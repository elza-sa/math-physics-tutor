import '../main.js';
import { api } from '../api.js';
import { t } from '../i18n.js';
import { $, esc, showAlert, hideAlert, errorMessage } from '../utils.js';

const state = {
  topics: [],
  exercises: [],
  currentExerciseIndex: 0,
  activeTopicId: null,
};

async function initHome() {
  state.topics = await api.getTopics().catch(() => []);
  populateTopicSelect();
  renderCurriculumTable();
  await loadTopicExercises($('subject-select').value);
}

function populateTopicSelect() {
  const subject = $('subject-select').value;
  const filtered = state.topics.filter((t) => t.subject === subject);
  const select = $('topic-select');
  select.innerHTML = filtered.map((t) => `<option value="${esc(t.id)}">${esc(t.title)}</option>`).join('');
  if (filtered.length > 0) {
    state.activeTopicId = filtered[0].id;
  }
}

async function loadTopicExercises(topicId) {
  state.activeTopicId = topicId || $('topic-select').value;
  state.exercises = await api.getExercises(state.activeTopicId).catch(() => []);
  state.currentExerciseIndex = 0;
  renderCurrentProblem();
}

function renderCurrentProblem() {
  const container = $('problem-display');
  const ex = state.exercises[state.currentExerciseIndex];

  hideAlert($('solve-alert'));
  $('hint-box').hidden = true;
  $('solution-box').hidden = true;
  $('answer-input').value = '';

  if (!ex) {
    container.innerHTML = `<p class="text-muted">${esc(t('common.empty'))}</p>`;
    $('solve-form').hidden = true;
    return;
  }

  $('solve-form').hidden = false;
  container.innerHTML = `
    <div class="problem-box stack-sm">
      <div class="cluster" style="justify-content: space-between">
        <span class="badge badge--warning">${esc(t(`diff.${ex.difficulty}`))}</span>
        <small class="text-muted">Problem ${state.currentExerciseIndex + 1} of ${state.exercises.length}</small>
      </div>
      <p class="problem-prompt">${esc(ex.prompt)}</p>
    </div>`;

  $('hint-text').textContent = ex.hint || '';
  $('solution-text').innerHTML = (ex.explanation || '')
    .split('\n')
    .filter(Boolean)
    .map((line) => `<li>${esc(line)}</li>`)
    .join('');
}

async function renderCurriculumTable() {
  const body = $('curriculum-body');
  if (!body) return;

  if (state.topics.length === 0) {
    body.innerHTML = `<tr><td colspan="5" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = state.topics.map((tItem) => `
    <tr>
      <td><span class="badge ${tItem.subject === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(tItem.subject === 'math' ? t('practice.subjectMath') : t('practice.subjectPhysics'))}</span></td>
      <td><strong>${esc(tItem.title)}</strong><br><small class="text-muted">${esc(tItem.summary)}</small></td>
      <td><span class="badge">${esc(t(`diff.${tItem.difficulty}`))}</span></td>
      <td>${esc(tItem.lessonsCount)}</td>
      <td>
        <button type="button" class="btn btn--sm btn--secondary" data-practice="${esc(tItem.id)}" data-subject="${esc(tItem.subject)}">
          ${esc(t('table.practiceAction'))}
        </button>
      </td>
    </tr>`).join('');
}

// Event Listeners
$('subject-select').addEventListener('change', async (event) => {
  populateTopicSelect();
  await loadTopicExercises($('topic-select').value);
});

$('topic-select').addEventListener('change', async (event) => {
  await loadTopicExercises(event.target.value);
});

$('hint-btn').addEventListener('click', () => {
  const hintBox = $('hint-box');
  hintBox.hidden = !hintBox.hidden;
});

$('solution-btn').addEventListener('click', () => {
  const solBox = $('solution-box');
  solBox.hidden = !solBox.hidden;
});

$('next-problem-btn').addEventListener('click', () => {
  if (state.exercises.length > 0) {
    state.currentExerciseIndex = (state.currentExerciseIndex + 1) % state.exercises.length;
    renderCurrentProblem();
  }
});

$('solve-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const alertEl = $('solve-alert');
  hideAlert(alertEl);

  const answer = $('answer-input').value.trim();
  if (!answer) {
    $('answer-input').focus();
    return;
  }

  const ex = state.exercises[state.currentExerciseIndex];
  if (!ex) return;

  try {
    const res = await api.solveExercise({ exerciseId: ex.id, submittedAnswer: answer });
    if (res.isCorrect) {
      showAlert(alertEl, 'success', t('practice.correct'));
      $('solution-box').hidden = false;
    } else {
      showAlert(alertEl, 'danger', t('practice.incorrect'));
      $('hint-box').hidden = false;
    }
  } catch (err) {
    showAlert(alertEl, 'danger', errorMessage(err));
  }
});

// Practice button in curriculum table
$('curriculum-body')?.addEventListener('click', async (event) => {
  const btn = event.target.closest('[data-practice]');
  if (!btn) return;
  const topicId = btn.dataset.practice;
  const subject = btn.dataset.subject;

  $('subject-select').value = subject;
  populateTopicSelect();
  $('topic-select').value = topicId;
  await loadTopicExercises(topicId);

  $('practice').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.addEventListener('langchange', () => {
  populateTopicSelect();
  renderCurriculumTable();
  renderCurrentProblem();
});

initHome();

