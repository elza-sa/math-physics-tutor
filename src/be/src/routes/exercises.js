const express = require('express');
const { query } = require('../db');
const { requireAuth, requireInstructor } = require('../middleware/auth');
const { ApiError, notFound } = require('../errors');
const { parse, z, difficulty, numParam } = require('../validation');

const router = express.Router();

const exerciseCreateSchema = z.object({
  topicId: z.string().trim().min(1),
  questionPrompt: z.string().trim().min(3),
  difficulty,
  correctAnswer: z.string().trim().min(1),
  hintText: z.string().optional().default(''),
  explanationText: z.string().optional().default(''),
  formulaRef: z.string().trim().max(100).optional().nullable(),
  category: z.enum(['practice', 'exam']).optional().default('practice'),
  examLevel: z.string().trim().max(100).optional().nullable(),
});

const solveSchema = z.object({
  exerciseId: z.coerce.number().int().min(1),
  submittedAnswer: z.string().optional().default(''),
});

// GET /exercises
router.get('/exercises', async (req, res) => {
  const { topic, category } = req.query;
  let sql = `
    SELECT e.exercise_id AS id, e.topic_id AS "topicId", t.title AS "topicTitle", s.slug AS "subjectSlug",
           e.question_prompt AS prompt, e.difficulty, e.correct_answer AS "correctAnswer",
           e.hint_text AS hint, e.explanation_text AS explanation,
           e.formula_ref AS "formulaRef", e.category, e.exam_level AS "examLevel"
    FROM exercises e
    JOIN topics t ON e.topic_id = t.topic_id
    JOIN subjects s ON t.subject_id = s.subject_id
  `;
  const conditions = [];
  const params = [];
  if (topic) {
    params.push(topic);
    conditions.push(`e.topic_id = $${params.length}`);
  }
  if (category) {
    params.push(category);
    conditions.push(`e.category = $${params.length}`);
  }
  if (conditions.length > 0) {
    sql += ' WHERE ' + conditions.join(' AND ');
  }
  sql += ' ORDER BY e.exercise_id ASC';
  const { rows } = await query(sql, params);
  res.json(rows);
});

// POST /exercises (Instructor/Admin)
router.post('/exercises', requireAuth, requireInstructor, async (req, res) => {
  const body = parse(exerciseCreateSchema, req.body);
  const { rows } = await query(
    `INSERT INTO exercises (topic_id, question_prompt, difficulty, correct_answer, hint_text, explanation_text, formula_ref, category, exam_level)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING exercise_id AS id, topic_id AS "topicId", question_prompt AS prompt, difficulty,
               correct_answer AS "correctAnswer", hint_text AS hint, explanation_text AS explanation,
               formula_ref AS "formulaRef", category, exam_level AS "examLevel"`,
    [
      body.topicId,
      body.questionPrompt,
      body.difficulty,
      body.correctAnswer,
      body.hintText,
      body.explanationText,
      body.formulaRef ?? null,
      body.category,
      body.examLevel ?? null,
    ],
  );
  res.status(201).json(rows[0]);
});

// DELETE /exercises/:id (Instructor/Admin)
router.delete('/exercises/:id', requireAuth, requireInstructor, async (req, res) => {
  const id = parse(numParam('id'), req.params).id;
  const { rows } = await query('DELETE FROM exercises WHERE exercise_id = $1 RETURNING exercise_id', [id]);
  if (!rows.length) throw notFound('Exercise not found');
  res.status(204).end();
});

// POST /exercises/solve
router.post('/exercises/solve', async (req, res) => {
  const body = parse(solveSchema, req.body);
  const { rows } = await query(
    'SELECT exercise_id, topic_id, question_prompt, correct_answer, hint_text, explanation_text FROM exercises WHERE exercise_id = $1',
    [body.exerciseId],
  );
  const exercise = rows[0];
  if (!exercise) throw notFound('Exercise not found');

  const cleanInput = String(body.submittedAnswer ?? '').trim().replace(/,/g, '.');
  const cleanTarget = String(exercise.correct_answer).trim().replace(/,/g, '.');

  const numInput = parseFloat(cleanInput);
  const numTarget = parseFloat(cleanTarget);
  const isNum = !isNaN(numInput) && !isNaN(numTarget);
  const isCorrect = isNum
    ? Math.abs(numInput - numTarget) < 0.05
    : cleanInput.toLowerCase() === cleanTarget.toLowerCase();

  const score = isCorrect ? 10 : 0;

  if (req.user) {
    await query(
      `INSERT INTO progress (user_id, topic_id, exercise_id, submitted_answer, is_correct, score)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [req.user.user_id, exercise.topic_id, exercise.exercise_id, cleanInput, isCorrect, score],
    );
  }

  res.json({
    isCorrect,
    score,
    hint: exercise.hint_text,
    explanation: exercise.explanation_text,
    correctAnswer: exercise.correct_answer,
  });
});

module.exports = router;

