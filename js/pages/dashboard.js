import '../main.js';
import { api } from '../api.js';
import { t } from '../i18n.js';
import { locTopic, locExercise } from '../curriculum-i18n.js';
import { $, esc, formatDateTime, requireUser, showAlert, hideAlert, errorMessage } from '../utils.js';

let currentUser = null;
const topicModal = $('topic-modal');
const exerciseModal = $('exercise-modal');

async function initDashboard() {
  currentUser = await requireUser(['teacher', 'admin']);
  if (!currentUser) return;

  await renderTopics();
  await renderExercises();
  await renderStudents();
}

async function renderTopics() {
  const topics = await api.getTopics().catch(() => []);
  const body = $('topics-body');
  if (!body) return;

  if (topics.length === 0) {
    body.innerHTML = `<tr><td colspan="5" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = topics.map((tItem) => {
    const loc = locTopic(tItem);
    return `
    <tr>
      <td><span class="badge ${tItem.subject === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(tItem.subject === 'math' ? t('practice.subjectMath') : t('practice.subjectPhysics'))}</span></td>
      <td><strong>${esc(loc.title)}</strong> <small class="text-muted">(${esc(loc.gradeLevel)})</small><br><small class="text-muted">${esc(loc.summary)}</small></td>
      <td><span class="badge">${esc(t(`diff.${tItem.difficulty}`))}</span></td>
      <td>${esc(tItem.lessonsCount)}</td>
      <td>
        <button type="button" class="btn btn--sm btn--danger" data-delete-topic="${esc(tItem.id)}">
          <span data-icon="trash"></span>
        </button>
      </td>
    </tr>`;
  }).join('');

  // Update topic selector in exercise form
  const select = $('exercise-topic');
  if (select) {
    select.innerHTML = topics.map((top) => `<option value="${esc(top.id)}">${esc(locTopic(top).title)} (${esc(top.subject === 'math' ? t('practice.subjectMath') : t('practice.subjectPhysics'))})</option>`).join('');
  }
}

async function renderExercises() {
  const exercises = await api.getExercises().catch(() => []);
  const body = $('exercises-body');
  if (!body) return;

  if (exercises.length === 0) {
    body.innerHTML = `<tr><td colspan="5" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = exercises.map((ex) => {
    const locEx = locExercise(ex);
    const topicTitle = locTopic({ id: ex.topicId, title: ex.topicId }).title;
    return `
    <tr>
      <td>${esc(topicTitle)}</td>
      <td><strong>${esc(locEx.prompt)}</strong><br><small class="text-muted">${esc(t('table.hint'))}: ${esc(locEx.hint || '–')}</small></td>
      <td><span class="badge">${esc(t(`diff.${ex.difficulty}`))}</span></td>
      <td><code>${esc(ex.correctAnswer)}</code></td>
      <td>
        <button type="button" class="btn btn--sm btn--danger" data-delete-exercise="${esc(ex.id)}">
          <span data-icon="trash"></span>
        </button>
      </td>
    </tr>`;
  }).join('');
}

async function renderStudents() {
  const students = await api.getStudentAnalytics().catch(() => []);
  const body = $('students-body');
  if (!body) return;

  if (students.length === 0) {
    body.innerHTML = `<tr><td colspan="5" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = students.map((s) => `
    <tr>
      <td><strong>${esc(s.username)}</strong></td>
      <td>${esc(s.email)}</td>
      <td>${esc(s.solvedCount)}</td>
      <td><span class="badge ${s.accuracy >= 70 ? 'badge--success' : 'badge--warning'}">${esc(s.accuracy)}%</span></td>
      <td>${esc(formatDateTime(s.lastActive))}</td>
    </tr>`).join('');
}

// AI Engine Recalibrate
$('ai-recalc-btn')?.addEventListener('click', async () => {
  const msgEl = $('ai-status-msg');
  try {
    const res = await api.recalibrateAI();
    showAlert(msgEl, 'success', res.message || t('common.success'));
    setTimeout(() => hideAlert(msgEl), 4000);
  } catch (err) {
    showAlert(msgEl, 'danger', errorMessage(err));
  }
});

// Modal triggers
$('add-topic-btn')?.addEventListener('click', () => {
  $('topic-form').reset();
  hideAlert($('topic-error'));
  topicModal.open();
});

$('add-exercise-btn')?.addEventListener('click', () => {
  $('exercise-form').reset();
  hideAlert($('exercise-error'));
  exerciseModal.open();
});

// Topic Form Submit
$('topic-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const errorEl = $('topic-error');
  hideAlert(errorEl);

  const title = $('topic-title').value.trim();
  const subject = $('topic-subject').value;
  const difficulty = $('topic-difficulty').value;
  const summary = $('topic-summary').value.trim();

  try {
    await api.createTopic({ title, subject, difficulty, summary, lessonsCount: 6 });
    topicModal.close();
    await renderTopics();
  } catch (err) {
    showAlert(errorEl, 'danger', errorMessage(err));
  }
});

// Exercise Form Submit
$('exercise-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const errorEl = $('exercise-error');
  hideAlert(errorEl);

  const topicId = $('exercise-topic').value;
  const prompt = $('exercise-prompt').value.trim();
  const difficulty = $('exercise-difficulty').value;
  const correctAnswer = $('exercise-answer').value.trim();
  const hint = $('exercise-hint').value.trim();
  const explanation = $('exercise-explanation').value.trim();

  try {
    await api.createExercise({ topicId, prompt, difficulty, correctAnswer, hint, explanation });
    exerciseModal.close();
    await renderExercises();
  } catch (err) {
    showAlert(errorEl, 'danger', errorMessage(err));
  }
});

// Table action delegations (Delete)
$('topics-body')?.addEventListener('click', async (event) => {
  const btn = event.target.closest('[data-delete-topic]');
  if (!btn) return;
  const id = btn.dataset.deleteTopic;
  if (confirm('Are you sure you want to delete this topic?')) {
    await api.deleteTopic(id).catch(alert);
    await renderTopics();
  }
});

$('exercises-body')?.addEventListener('click', async (event) => {
  const btn = event.target.closest('[data-delete-exercise]');
  if (!btn) return;
  const id = btn.dataset.deleteExercise;
  if (confirm('Are you sure you want to delete this exercise?')) {
    await api.deleteExercise(id).catch(alert);
    await renderExercises();
  }
});

document.addEventListener('langchange', () => {
  if (currentUser) {
    renderTopics();
    renderExercises();
    renderStudents();
  }
});

initDashboard();

