const express = require('express');
const { requireAuth, requireInstructor, requireAdmin } = require('../middleware/auth');
const ctrl = require('./examTasksController');

const router = express.Router();

router.get('/exam-tasks', ctrl.list);
router.get('/exam-tasks/years', ctrl.years);
router.get('/exam-tasks/topics', ctrl.topics);
router.get('/exam-tasks/progress', ctrl.progress);
router.get('/exam-tasks/documents', ctrl.documents);
router.post('/exam-tasks/import', requireAuth, requireAdmin, ctrl.importTasks);
router.post('/exam-tasks', requireAuth, requireInstructor, ctrl.create);

router.get('/exam-tasks/:id/hints', ctrl.hints);
router.get('/exam-tasks/:id/solution', ctrl.solution);
router.post('/exam-tasks/:id/attempts', ctrl.attempt);
router.put('/exam-tasks/:id/status', requireAuth, requireAdmin, ctrl.setStatus);
router.put('/exam-tasks/:id', requireAuth, requireInstructor, ctrl.update);
router.get('/exam-tasks/:id', ctrl.getOne);

module.exports = router;
