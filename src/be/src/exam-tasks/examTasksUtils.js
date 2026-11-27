const KNOWN_FORMULA_IDS = new Set([
  'math-percent',
  'math-pythagoras',
  'math-short-mult',
  'math-quadratic',
  'math-linear-fn',
  'math-right-trig',
  'math-circle-area',
  'math-progression',
  'math-vectors',
  'math-trig-laws',
  'math-combinatorics',
  'math-logarithms',
  'math-calculus',
  'phys-velocity',
  'phys-forces',
  'phys-energy',
  'phys-heat',
  'phys-electricity',
  'phys-waves-optics',
  'phys-thermo-gas',
  'phys-modern-constants',
]);

const PUBLIC_STATUSES = new Set(['published']);
const ALL_STATUSES = ['draft', 'imported', 'needs_review', 'reviewed', 'published'];

function normalizeAnswer(value) {
  return String(value ?? '').trim().replace(/,/g, '.').replace(/\s+/g, '');
}

function answersMatch(submitted, expected) {
  const cleanInput = normalizeAnswer(submitted);
  const cleanTarget = normalizeAnswer(expected);
  const numInput = parseFloat(cleanInput);
  const numTarget = parseFloat(cleanTarget);
  const isNum = !Number.isNaN(numInput) && !Number.isNaN(numTarget) && cleanInput !== '' && cleanTarget !== '';
  if (isNum) return Math.abs(numInput - numTarget) < 0.05;
  return cleanInput.toLowerCase() === cleanTarget.toLowerCase();
}

function scoreAttempt(task, submittedAnswer) {
  const maxPoints = Number(task.task?.maxPoints) || 0;
  const isCorrect = answersMatch(submittedAnswer, task.task?.correctAnswer);
  return { isCorrect, score: isCorrect ? maxPoints : 0, maxPoints };
}

function locField(field, lang = 'lv') {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.lv || field.en || field.cs || '';
}

function validateExamTask(task, { requirePublished = false } = {}) {
  const errors = [];
  if (!task || typeof task !== 'object') {
    return { ok: false, errors: ['Task must be an object'], canPublish: false };
  }
  if (!task.id || typeof task.id !== 'string') errors.push('Missing task id');
  if (!task.task?.prompt) errors.push('Missing task text');
  if (!task.source?.year) errors.push('Missing exam year');
  if (!task.metadata?.grade) errors.push('Missing grade');
  if (!task.task?.maxPoints && task.task?.maxPoints !== 0) errors.push('Missing max points');
  if (!task.source?.rightsCheck) errors.push('Missing rights-check note');

  const criteriaPoints = (task.criteria || []).reduce((sum, c) => sum + Number(c.points || 0), 0);
  if (task.criteria?.length && criteriaPoints !== Number(task.task.maxPoints)) {
    errors.push(`Criteria points (${criteriaPoints}) do not match maxPoints (${task.task.maxPoints})`);
  }

  const criterionIds = new Set((task.criteria || []).map((c) => c.id));
  for (const step of task.solution || []) {
    if (step.criterionRef && !criterionIds.has(step.criterionRef)) {
      errors.push(`Solution step ${step.step} references unknown criterion ${step.criterionRef}`);
    }
  }

  for (const hint of task.formulaHints || []) {
    if (hint.unresolved || !hint.formulaId) continue;
    if (!KNOWN_FORMULA_IDS.has(hint.formulaId)) {
      errors.push(`Unknown formula id: ${hint.formulaId}`);
    }
  }

  if (!task.source || (task.source.page == null && !task.isDemo && !task.source.tasksPdfUrl)) {
    if (!task.isDemo) errors.push('PDF page or tasks PDF URL is missing');
  }

  if (requirePublished && task.status !== 'published') {
    errors.push('Only reviewed-and-published tasks may be public');
  }

  const canPublish = errors.length === 0 && ['reviewed', 'published'].includes(task.status);
  return { ok: errors.length === 0, errors, canPublish };
}

function toCatalogItem(task, progress = null) {
  return {
    id: task.id,
    status: task.status,
    isDemo: Boolean(task.isDemo),
    title: task.task?.title || task.id,
    number: task.task?.number || '',
    subject: task.metadata?.subject,
    grade: task.metadata?.grade,
    year: task.source?.year,
    examLevel: task.metadata?.examLevel,
    topics: task.metadata?.topics || [],
    difficulty: task.metadata?.difficulty,
    maxPoints: task.task?.maxPoints || 0,
    solveStatus: progress?.solveStatus || 'unsolved',
  };
}

function publicTaskView(task) {
  const clone = structuredClone(task);
  delete clone.task.correctAnswer;
  delete clone.solution;
  delete clone.criteria;
  delete clone.hints;
  delete clone.formulaHints;
  return clone;
}

function solveStatusFromAttempts(attempts) {
  if (!attempts?.length) return 'unsolved';
  if (attempts.some((a) => a.isCorrect)) return 'solved';
  return 'started';
}

module.exports = {
  KNOWN_FORMULA_IDS,
  PUBLIC_STATUSES,
  ALL_STATUSES,
  normalizeAnswer,
  answersMatch,
  scoreAttempt,
  locField,
  validateExamTask,
  toCatalogItem,
  publicTaskView,
  solveStatusFromAttempts,
};
