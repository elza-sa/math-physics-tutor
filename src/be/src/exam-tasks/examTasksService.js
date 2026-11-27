const { ApiError, notFound, forbidden } = require('../errors');
const repo = require('./examTasksRepository');
const {
  validateExamTask,
  toCatalogItem,
  publicTaskView,
  scoreAttempt,
  solveStatusFromAttempts,
} = require('./examTasksUtils');

function progressMap(attempts) {
  const byTask = {};
  for (const a of attempts) {
    if (!byTask[a.taskId]) byTask[a.taskId] = [];
    byTask[a.taskId].push(a);
  }
  const map = {};
  for (const [taskId, list] of Object.entries(byTask)) {
    const hintsUsed = Math.max(0, ...list.map((x) => x.hintsUsed || 0));
    map[taskId] = {
      solveStatus: solveStatusFromAttempts(list),
      lastScore: list[0]?.score ?? 0,
      hintsUsed,
      incorrect: list.some((x) => !x.isCorrect),
      usedHints: hintsUsed > 0,
    };
  }
  return map;
}

async function listTasks(query, user) {
  const includeDrafts = Boolean(query.includeDrafts) && user && (user.role === 'teacher' || user.role === 'admin');
  const tasks = await repo.listTaskRows({ includeDrafts });
  const attempts = user ? await repo.listAttempts(user.user_id) : [];
  const progress = progressMap(attempts);

  let items = tasks.map((task) => toCatalogItem(task, progress[task.id]));

  if (query.subject) items = items.filter((t) => t.subject === query.subject);
  if (query.grade) items = items.filter((t) => Number(t.grade) === Number(query.grade));
  if (query.year) items = items.filter((t) => Number(t.year) === Number(query.year));
  if (query.examLevel) items = items.filter((t) => t.examLevel === query.examLevel);
  if (query.topic) items = items.filter((t) => (t.topics || []).includes(query.topic));
  if (query.difficulty) items = items.filter((t) => t.difficulty === query.difficulty);
  if (query.status) items = items.filter((t) => t.solveStatus === query.status);
  if (query.q) {
    const q = query.q.toLowerCase();
    items = items.filter((t) => `${t.title} ${t.number}`.toLowerCase().includes(q));
  }
  if (query.mode === 'review') {
    items = items.filter((t) => {
      const p = progress[t.id];
      return p && (p.incorrect || p.usedHints);
    });
  }
  return items;
}

async function getPublicTask(id, user) {
  const task = await repo.getTask(id);
  if (!task) throw notFound('Exam task not found');
  const isStaff = user && (user.role === 'teacher' || user.role === 'admin');
  if (task.status !== 'published' && !isStaff) throw notFound('Exam task not found');
  return publicTaskView(task);
}

async function getFullTask(id, user, { allowUnpublished = false } = {}) {
  const task = await repo.getTask(id);
  if (!task) throw notFound('Exam task not found');
  const isStaff = user && (user.role === 'teacher' || user.role === 'admin');
  if (task.status !== 'published' && !(allowUnpublished && isStaff)) throw notFound('Exam task not found');
  return task;
}

async function getYears() {
  const tasks = await repo.listTaskRows({ includeDrafts: false });
  const years = [...new Set(tasks.map((t) => t.source?.year).filter(Boolean))].sort((a, b) => b - a);
  return { years };
}

async function getTopics() {
  const tasks = await repo.listTaskRows({ includeDrafts: false });
  const math = new Set();
  const physics = new Set();
  for (const t of tasks) {
    const bucket = t.metadata?.subject === 'physics' ? physics : math;
    for (const topic of t.metadata?.topics || []) bucket.add(topic);
  }
  return { math: [...math].sort(), physics: [...physics].sort() };
}

async function getHints(id, user) {
  const task = await getFullTask(id, user);
  return { id: task.id, hints: task.hints || {}, formulaHints: task.formulaHints || [] };
}

async function getSolution(id, user) {
  const task = await getFullTask(id, user);
  return {
    id: task.id,
    solution: task.solution || [],
    criteria: task.criteria || [],
    formulaHints: task.formulaHints || [],
  };
}

async function submitAttempt(id, user, body) {
  const task = await getFullTask(id, user);
  const result = scoreAttempt(task, body.submittedAnswer);
  if (!user) {
    return { ...result, attempt: null, guest: true };
  }
  const attempt = await repo.insertAttempt({
    taskId: id,
    userId: user.user_id,
    mode: body.mode || 'practice',
    submittedAnswer: String(body.submittedAnswer ?? ''),
    isCorrect: result.isCorrect,
    score: result.score,
    maxPoints: result.maxPoints,
    hintsUsed: body.hintsUsed || 0,
    durationSeconds: body.durationSeconds || 0,
  });
  return { ...result, attempt };
}

async function getProgress(user) {
  if (!user) return { items: [] };
  const attempts = await repo.listAttempts(user.user_id);
  const map = progressMap(attempts);
  return { items: map, attempts };
}

function assertStaff(user) {
  if (!user || (user.role !== 'teacher' && user.role !== 'admin')) throw forbidden();
}

function assertAdmin(user) {
  if (!user || user.role !== 'admin') throw forbidden();
}

async function saveTask(user, task, { imported = false } = {}) {
  assertStaff(user);
  const prepared = {
    ...task,
    status: imported ? 'needs_review' : (task.status || 'draft'),
  };
  if (imported) {
    prepared.solution = (prepared.solution || []).map((s) => ({ ...s, aiGenerated: true, reviewed: false }));
    prepared.criteria = (prepared.criteria || []).map((c) => ({ ...c, aiGenerated: true, reviewed: false }));
  }
  const validation = validateExamTask(prepared);
  if (prepared.status === 'published') {
    if (user.role !== 'admin') throw forbidden();
    if (!validation.ok) {
      throw new ApiError(400, 'generic', `Cannot publish: ${validation.errors.join('; ')}`);
    }
    if (prepared.status === 'published' && !['reviewed', 'published'].includes(task.status) && user.role === 'admin') {
      // Admin may publish only after validation passes; still require reviewed unless already published demo.
      if (!prepared.isDemo && task.status !== 'reviewed' && task.status !== 'published') {
        throw new ApiError(400, 'generic', 'Task must be marked reviewed before publishing');
      }
    }
  }
  return repo.upsertTask(prepared);
}

async function setStatus(user, id, status) {
  assertAdmin(user);
  const task = await repo.getTask(id);
  if (!task) throw notFound('Exam task not found');
  const next = { ...task, status };
  if (status === 'published') {
    const validation = validateExamTask({ ...next, status: 'reviewed' });
    if (!validation.ok) throw new ApiError(400, 'generic', `Cannot publish: ${validation.errors.join('; ')}`);
    if (!task.isDemo && task.status !== 'reviewed' && task.status !== 'published') {
      throw new ApiError(400, 'generic', 'Task must be marked reviewed before publishing');
    }
  }
  return repo.upsertTask(next);
}

async function importTasks(user, tasks) {
  assertAdmin(user);
  const saved = [];
  for (const task of tasks) {
    saved.push(await saveTask(user, { ...task, status: 'needs_review' }, { imported: true }));
  }
  return { imported: saved.length, tasks: saved.map((t) => t.id) };
}

async function documents() {
  return repo.listDocuments();
}

module.exports = {
  listTasks,
  getPublicTask,
  getFullTask,
  getYears,
  getTopics,
  getHints,
  getSolution,
  submitAttempt,
  getProgress,
  saveTask,
  setStatus,
  importTasks,
  documents,
  progressMap,
};
