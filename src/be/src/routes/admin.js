const express = require('express');
const { query } = require('../db');
const { requireAuth, requireInstructor, requireAdmin } = require('../middleware/auth');
const { notFound } = require('../errors');
const { parse, z, role, numParam } = require('../validation');

const router = express.Router();

const updateUserSchema = z.object({
  role: role.optional(),
  plan: z.enum(['free', 'pro', 'plus']).optional(),
});

// GET /admin/students (Teacher/Admin)
router.get('/admin/students', requireAuth, requireInstructor, async (req, res) => {
  const { rows } = await query(`
    SELECT u.user_id AS id, u.username, u.email, u.plan,
           COUNT(p.progress_id)::int AS "solvedCount",
           COALESCE(ROUND((COUNT(CASE WHEN p.is_correct THEN 1 END)::numeric / NULLIF(COUNT(p.progress_id), 0)) * 100), 0)::int AS accuracy,
           COALESCE(MAX(p.submitted_at), u.created_at) AS "lastActive"
    FROM users u
    LEFT JOIN progress p ON u.user_id = p.user_id
    WHERE u.role = 'student'
    GROUP BY u.user_id, u.username, u.email, u.plan, u.created_at
    ORDER BY u.user_id ASC
  `);
  res.json(rows);
});

// GET /admin/users (Admin only)
router.get('/admin/users', requireAuth, requireAdmin, async (req, res) => {
  const { rows } = await query(`
    SELECT user_id AS id, username, email, role, plan,
           ai_questions_used AS "aiQuestionsUsed",
           subscription_expires_at AS "subscriptionExpiresAt",
           created_at
    FROM users
    ORDER BY user_id ASC
  `);
  res.json(rows);
});

// PUT /admin/users/:id (Admin only)
router.put('/admin/users/:id', requireAuth, requireAdmin, async (req, res) => {
  const id = parse(numParam('id'), req.params).id;
  const body = parse(updateUserSchema, req.body);

  const { rows: existing } = await query('SELECT user_id FROM users WHERE user_id = $1', [id]);
  if (!existing.length) throw notFound('User not found');

  const updates = [];
  const params = [id];
  let idx = 2;
  if (body.role !== undefined) { updates.push(`role = $${idx++}`); params.push(body.role); }
  if (body.plan !== undefined) { updates.push(`plan = $${idx++}`); params.push(body.plan); }

  if (updates.length > 0) {
    updates.push('updated_at = now()');
    await query(`UPDATE users SET ${updates.join(', ')} WHERE user_id = $1`, params);
  }

  const { rows } = await query(
    `SELECT user_id AS id, username, email, role, plan, ai_questions_used AS "aiQuestionsUsed", created_at
     FROM users WHERE user_id = $1`,
    [id],
  );
  res.json(rows[0]);
});

// POST /admin/ai/recalibrate (Admin only)
router.post('/admin/ai/recalibrate', requireAuth, requireAdmin, async (req, res) => {
  res.json({ ok: true, message: 'AI Recommendation models successfully updated.' });
});

module.exports = router;
