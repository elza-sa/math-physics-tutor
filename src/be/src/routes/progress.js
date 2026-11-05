const express = require('express');
const { query } = require('../db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /me/progress
router.get('/me/progress', async (req, res) => {
  if (!req.user) {
    return res.json({ history: [], stats: { solved: 0, accuracy: 0, points: 0 } });
  }

  const { rows: history } = await query(
    `SELECT p.progress_id AS id, p.topic_id AS "topicId", t.title AS "topicTitle",
            p.submitted_answer AS "submittedAnswer", p.is_correct AS "isCorrect",
            p.score, p.submitted_at AS "submittedAt", e.question_prompt AS prompt
     FROM progress p
     LEFT JOIN topics t ON p.topic_id = t.topic_id
     LEFT JOIN exercises e ON p.exercise_id = e.exercise_id
     WHERE p.user_id = $1
     ORDER BY p.submitted_at DESC
     LIMIT 50`,
    [req.user.user_id],
  );

  const total = history.length;
  const correct = history.filter((h) => h.isCorrect).length;
  const points = history.reduce((sum, h) => sum + (h.score || 0), 0);
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  res.json({
    history,
    stats: { solved: total, accuracy, points },
  });
});

// GET /me/recommendations
router.get('/me/recommendations', async (req, res) => {
  if (!req.user) {
    const { rows: sample } = await query(
      `SELECT t.topic_id AS id, t.title, t.difficulty, s.name AS "subjectName",
              'Recommended foundational topic for new learners.' AS reason
       FROM topics t
       JOIN subjects s ON t.subject_id = s.subject_id
       ORDER BY t.topic_id ASC
       LIMIT 3`,
    );
    return res.json(sample.map((r) => ({
      topic: { id: r.id, title: r.title, difficulty: r.difficulty, subjectName: r.subjectName },
      reason: r.reason,
    })));
  }

  // Find topics where student has low accuracy (< 70%) or unpracticed topics
  const { rows: topics } = await query(
    `SELECT t.topic_id AS id, t.title, t.difficulty, s.name AS "subjectName",
            COUNT(p.progress_id)::int AS attempts,
            COUNT(CASE WHEN p.is_correct THEN 1 END)::int AS correct_attempts
     FROM topics t
     JOIN subjects s ON t.subject_id = s.subject_id
     LEFT JOIN progress p ON p.topic_id = t.topic_id AND p.user_id = $1
     GROUP BY t.topic_id, t.title, t.difficulty, s.name
     ORDER BY attempts ASC, t.topic_id ASC`,
    [req.user.user_id],
  );

  const recs = [];
  for (const t of topics) {
    if (t.attempts > 0) {
      const accuracy = (t.correct_attempts / t.attempts) * 100;
      if (accuracy < 70) {
        recs.push({
          topic: { id: t.id, title: t.title, difficulty: t.difficulty, subjectName: t.subjectName },
          reason: `Accuracy in ${t.title} is ${Math.round(accuracy)}%. Targeted review recommended.`,
        });
      }
    } else {
      recs.push({
        topic: { id: t.id, title: t.title, difficulty: t.difficulty, subjectName: t.subjectName },
        reason: `New topic ready to explore: ${t.title}.`,
      });
    }
    if (recs.length >= 3) break;
  }

  res.json(recs);
});

module.exports = router;

