const express = require('express');
const { query } = require('../db');
const { requireAuth, requireInstructor } = require('../middleware/auth');
const { notFound } = require('../errors');
const { parse, z, numParam } = require('../validation');

const router = express.Router();

const createAssignmentSchema = z.object({
  exerciseId: z.coerce.number().int().min(1),
  topicId: z.string().trim().min(1),
  studentId: z.coerce.number().int().min(1).optional().nullable(),
  classGroup: z.string().trim().min(1).max(100).optional().default('9.A klase'),
  dueDate: z.string().trim().optional().nullable(),
});

// GET /assignments
router.get('/assignments', requireAuth, async (req, res) => {
  const isStaff = req.user.role === 'teacher' || req.user.role === 'admin';
  let sql = `
    SELECT a.assignment_id AS id, a.exercise_id AS "exerciseId", a.topic_id AS "topicId",
           a.student_id AS "studentId", a.class_group AS "classGroup",
           to_char(a.due_date, 'YYYY-MM-DD') AS "dueDate", a.status,
           a.created_at AS "createdAt", a.completed_at AS "completedAt",
           e.question_prompt AS prompt, t.title AS "topicTitle", s.slug AS subject,
           u.username AS "studentName"
    FROM assignments a
    JOIN exercises e ON a.exercise_id = e.exercise_id
    JOIN topics t ON a.topic_id = t.topic_id
    JOIN subjects s ON t.subject_id = s.subject_id
    LEFT JOIN users u ON a.student_id = u.user_id
  `;
  const params = [];
  if (!isStaff) {
    sql += ' WHERE a.student_id = $1 OR a.student_id IS NULL';
    params.push(req.user.user_id);
  }
  sql += ' ORDER BY a.created_at DESC';
  const { rows } = await query(sql, params);
  res.json(rows);
});

// POST /assignments (Teacher/Admin)
router.post('/assignments', requireAuth, requireInstructor, async (req, res) => {
  const body = parse(createAssignmentSchema, req.body);
  const { rows } = await query(
    `INSERT INTO assignments (exercise_id, topic_id, student_id, class_group, due_date, assigned_by)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING assignment_id AS id, exercise_id AS "exerciseId", topic_id AS "topicId",
               student_id AS "studentId", class_group AS "classGroup",
               to_char(due_date, 'YYYY-MM-DD') AS "dueDate", status, created_at AS "createdAt"`,
    [body.exerciseId, body.topicId, body.studentId ?? null, body.classGroup, body.dueDate || null, req.user.user_id],
  );
  res.status(201).json(rows[0]);
});

// POST /assignments/:id/complete (Student/Staff)
router.post('/assignments/:id/complete', requireAuth, async (req, res) => {
  const id = parse(numParam('id'), req.params).id;
  const { rows } = await query(
    `UPDATE assignments SET status = 'completed', completed_at = now()
     WHERE assignment_id = $1
     RETURNING assignment_id AS id, status, completed_at AS "completedAt"`,
    [id],
  );
  if (!rows.length) throw notFound('Assignment not found');
  res.json(rows[0]);
});

// DELETE /assignments/:id (Teacher/Admin)
router.delete('/assignments/:id', requireAuth, requireInstructor, async (req, res) => {
  const id = parse(numParam('id'), req.params).id;
  const { rows } = await query('DELETE FROM assignments WHERE assignment_id = $1 RETURNING assignment_id', [id]);
  if (!rows.length) throw notFound('Assignment not found');
  res.status(204).end();
});

module.exports = router;
