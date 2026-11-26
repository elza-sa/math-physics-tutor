const express = require('express');
const { query } = require('../db');
const { requireAuth, requireInstructor } = require('../middleware/auth');
const { ApiError, notFound, isUniqueViolation } = require('../errors');
const { parse, z, difficulty } = require('../validation');

const router = express.Router();

const topicCreateSchema = z.object({
  id: z.string().trim().min(2).max(100),
  subjectId: z.coerce.number().int().min(1),
  gradeLevel: z.string().trim().max(150).optional().default('Skola 2030'),
  title: z.string().trim().min(2).max(255),
  difficulty,
  lessonsCount: z.coerce.number().int().min(1).default(4),
  summary: z.string().optional().default(''),
});

const topicUpdateSchema = z.object({
  gradeLevel: z.string().trim().max(150).optional(),
  title: z.string().trim().min(2).max(255).optional(),
  difficulty: difficulty.optional(),
  lessonsCount: z.coerce.number().int().min(1).optional(),
  summary: z.string().optional(),
});

// GET /subjects
router.get('/subjects', async (req, res) => {
  const { rows } = await query('SELECT subject_id, name, slug, description FROM subjects ORDER BY subject_id ASC');
  res.json(rows);
});

// GET /topics
router.get('/topics', async (req, res) => {
  const { subject } = req.query;
  let sql = `
    SELECT t.topic_id AS id, t.subject_id AS "subjectId", s.slug AS subject, s.slug AS "subjectSlug", s.name AS "subjectName",
           t.grade_level AS "gradeLevel", t.title, t.difficulty, t.lessons_count AS "lessonsCount", t.summary
    FROM topics t
    JOIN subjects s ON t.subject_id = s.subject_id
  `;
  const params = [];
  if (subject) {
    if (isNaN(Number(subject))) {
      sql += ' WHERE lower(s.slug) = lower($1)';
      params.push(subject);
    } else {
      sql += ' WHERE s.subject_id = $1';
      params.push(Number(subject));
    }
  }
  sql += ' ORDER BY t.subject_id ASC, t.topic_id ASC';
  const { rows } = await query(sql, params);
  res.json(rows);
});

// POST /topics (Instructor/Admin)
router.post('/topics', requireAuth, requireInstructor, async (req, res) => {
  const body = parse(topicCreateSchema, req.body);
  try {
    const { rows } = await query(
      `INSERT INTO topics (topic_id, subject_id, grade_level, title, difficulty, lessons_count, summary)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING topic_id AS id, subject_id AS "subjectId", grade_level AS "gradeLevel", title, difficulty, lessons_count AS "lessonsCount", summary`,
      [body.id, body.subjectId, body.gradeLevel, body.title, body.difficulty, body.lessonsCount, body.summary],
    );
    res.status(201).json(rows[0]);
  } catch (error) {
    if (isUniqueViolation(error)) throw new ApiError(409, 'topic_exists', 'Topic ID already exists');
    throw error;
  }
});

// PUT /topics/:id (Instructor/Admin)
router.put('/topics/:id', requireAuth, requireInstructor, async (req, res) => {
  const { id } = req.params;
  const body = parse(topicUpdateSchema, req.body);
  const { rows: existing } = await query('SELECT topic_id FROM topics WHERE topic_id = $1', [id]);
  if (!existing.length) throw notFound('Topic not found');

  const updates = [];
  const params = [id];
  let idx = 2;
  if (body.gradeLevel !== undefined) { updates.push(`grade_level = $${idx++}`); params.push(body.gradeLevel); }
  if (body.title !== undefined) { updates.push(`title = $${idx++}`); params.push(body.title); }
  if (body.difficulty !== undefined) { updates.push(`difficulty = $${idx++}`); params.push(body.difficulty); }
  if (body.lessonsCount !== undefined) { updates.push(`lessons_count = $${idx++}`); params.push(body.lessonsCount); }
  if (body.summary !== undefined) { updates.push(`summary = $${idx++}`); params.push(body.summary); }

  if (updates.length > 0) {
    await query(`UPDATE topics SET ${updates.join(', ')} WHERE topic_id = $1`, params);
  }

  const { rows } = await query(
    'SELECT topic_id AS id, subject_id AS "subjectId", grade_level AS "gradeLevel", title, difficulty, lessons_count AS "lessonsCount", summary FROM topics WHERE topic_id = $1',
    [id],
  );
  res.json(rows[0]);
});

// DELETE /topics/:id (Instructor/Admin)
router.delete('/topics/:id', requireAuth, requireInstructor, async (req, res) => {
  const { id } = req.params;
  const { rows } = await query('DELETE FROM topics WHERE topic_id = $1 RETURNING topic_id', [id]);
  if (!rows.length) throw notFound('Topic not found');
  res.status(204).end();
});

module.exports = router;

