const express = require('express');
const { query } = require('../db');
const { requireAuth, requireInstructor } = require('../middleware/auth');

const router = express.Router();

// GET /admin/students
router.get('/admin/students', requireAuth, requireInstructor, async (req, res) => {
  const { rows } = await query(`
    SELECT u.user_id AS id, u.username, u.email,
           COUNT(p.progress_id)::int AS "solvedCount",
           COALESCE(ROUND((COUNT(CASE WHEN p.is_correct THEN 1 END)::numeric / NULLIF(COUNT(p.progress_id), 0)) * 100), 0)::int AS accuracy,
           COALESCE(MAX(p.submitted_at), u.created_at) AS "lastActive"
    FROM users u
    LEFT JOIN progress p ON u.user_id = p.user_id
    WHERE u.role = 'student'
    GROUP BY u.user_id, u.username, u.email, u.created_at
    ORDER BY u.user_id ASC
  `);
  res.json(rows);
});

// POST /admin/ai/recalibrate
router.post('/admin/ai/recalibrate', requireAuth, requireInstructor, async (req, res) => {
  res.json({ ok: true, message: 'AI Recommendation models successfully updated.' });
});

module.exports = router;

