import '../main.js';
import '../components/payment-modal.js';
import { api } from '../api.js';
import { getLang, t } from '../i18n.js';
import { locTopic, locExercise, locGrade } from '../curriculum-i18n.js';
import { renderIcons } from '../icons.js';
import { $, esc, showAlert, hideAlert, errorMessage } from '../utils.js';

const state = {
  topics: [],
  exercises: [],
  currentExerciseIndex: 0,
  activeTopicId: null,
  activeAssignmentId: null,
  billing: { isPro: false, isPlus: false, plan: 'free', aiQuestionsUsed: 0, aiQuestionsLimit: 15, aiQuestionsRemaining: 15 },
};

async function initHome() {
  state.topics = await api.getTopics().catch(() => []);
  const qs = new URLSearchParams(location.search);
  const reqTopic = qs.get('topic');
  const reqExercise = qs.get('exercise');
  state.activeAssignmentId = qs.get('assignment') ? Number(qs.get('assignment')) : null;

  if (reqTopic) {
    const matched = state.topics.find((tItem) => tItem.id === reqTopic);
    if (matched) {
      $('subject-select').value = matched.subject;
    }
  }

  populateTopicSelect();
  if (reqTopic && state.topics.some((tItem) => tItem.id === reqTopic)) {
    $('topic-select').value = reqTopic;
    state.activeTopicId = reqTopic;
  }

  populateGradeFilter();
  renderCurriculumTable();
  await loadTopicExercises($('topic-select').value, reqExercise);
  await refreshBillingStatus();
  appendAiMessage('bot', t('ai.welcome'));
}

function populateTopicSelect() {
  const subject = $('subject-select').value;
  const filtered = state.topics.filter((tItem) => tItem.subject === subject);
  const select = $('topic-select');
  const prevValue = select.value;

  const groups = new Map();
  for (const item of filtered) {
    const grade = item.gradeLevel || 'Skola 2030';
    if (!groups.has(grade)) groups.set(grade, []);
    groups.get(grade).push(item);
  }

  select.innerHTML = Array.from(groups.entries()).map(([grade, items]) => `
    <optgroup label="${esc(locGrade(grade))}">
      ${items.map((tItem) => `<option value="${esc(tItem.id)}">${esc(locTopic(tItem).title)}</option>`).join('')}
    </optgroup>`).join('');

  if (prevValue && filtered.some((tItem) => tItem.id === prevValue)) {
    select.value = prevValue;
    state.activeTopicId = prevValue;
  } else if (filtered.length > 0) {
    state.activeTopicId = filtered[0].id;
  }
}

function populateGradeFilter() {
  const subj = $('curriculum-filter-subject')?.value || 'all';
  const select = $('curriculum-filter-grade');
  if (!select) return;

  const previous = select.value || 'all';
  const relevant = subj === 'all' ? state.topics : state.topics.filter((tItem) => tItem.subject === subj);
  const grades = Array.from(new Set(relevant.map((tItem) => tItem.gradeLevel || 'Skola 2030')));

  select.innerHTML = `<option value="all">${esc(t('curriculum.allGrades'))}</option>` +
    grades.map((g) => `<option value="${esc(g)}">${esc(locGrade(g))}</option>`).join('');

  if (grades.includes(previous)) {
    select.value = previous;
  }
}

async function loadTopicExercises(topicId, targetExerciseId = null) {
  state.activeTopicId = topicId || $('topic-select').value;
  state.exercises = await api.getExercises(state.activeTopicId).catch(() => []);
  state.currentExerciseIndex = 0;
  if (targetExerciseId) {
    const idx = state.exercises.findIndex((e) => String(e.id) === String(targetExerciseId));
    if (idx >= 0) state.currentExerciseIndex = idx;
  }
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

  const localizedEx = locExercise(ex);
  $('solve-form').hidden = false;
  container.innerHTML = `
    <div class="problem-box stack-sm">
      <div class="cluster" style="justify-content: space-between">
        <span class="badge badge--warning">${esc(t(`diff.${ex.difficulty}`))}</span>
        <small class="text-muted">${state.currentExerciseIndex + 1} / ${state.exercises.length}</small>
      </div>
      <p class="problem-prompt">${esc(localizedEx.prompt)}</p>
    </div>`;

  $('hint-text').textContent = localizedEx.hint || '';
  const formulaWrap = $('hint-formula-wrap');
  const formulaLink = $('hint-formula-link');
  if (formulaWrap && formulaLink) {
    if (ex.formulaRef) {
      formulaLink.href = `formulas.html?formula=${encodeURIComponent(ex.formulaRef)}`;
      formulaWrap.hidden = false;
    } else {
      formulaWrap.hidden = true;
    }
  }
  $('solution-text').innerHTML = (localizedEx.explanation || '')
    .split('\n')
    .filter(Boolean)
    .map((line) => `<li>${esc(line)}</li>`)
    .join('');
}

function renderCurriculumTable() {
  const body = $('curriculum-body');
  if (!body) return;

  const subjFilter = $('curriculum-filter-subject')?.value || 'all';
  const gradeFilter = $('curriculum-filter-grade')?.value || 'all';

  const visible = state.topics.filter((tItem) => {
    if (subjFilter !== 'all' && tItem.subject !== subjFilter) return false;
    if (gradeFilter !== 'all' && (tItem.gradeLevel || 'Skola 2030') !== gradeFilter) return false;
    return true;
  });

  if (visible.length === 0) {
    body.innerHTML = `<tr><td colspan="6" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = visible.map((tItem) => {
    const loc = locTopic(tItem);
    return `
    <tr>
      <td><span class="badge ${tItem.subject === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(tItem.subject === 'math' ? t('practice.subjectMath') : t('practice.subjectPhysics'))}</span></td>
      <td><small>${esc(loc.gradeLevel)}</small></td>
      <td><strong>${esc(loc.title)}</strong><br><small class="text-muted">${esc(loc.summary)}</small></td>
      <td><span class="badge">${esc(t(`diff.${tItem.difficulty}`))}</span></td>
      <td>${esc(tItem.lessonsCount)}</td>
      <td>
        <button type="button" class="btn btn--sm btn--secondary" data-practice="${esc(tItem.id)}" data-subject="${esc(tItem.subject)}">
          ${esc(t('table.practiceAction'))}
        </button>
      </td>
    </tr>`;
  }).join('');
}

async function refreshBillingStatus() {
  const status = await api.getBillingStatus().catch(() => state.billing);
  state.billing = status;
  renderBillingBadge();
}

function renderBillingBadge() {
  const badge = $('ai-quota-badge');
  const paywall = $('ai-paywall-alert');
  if (!badge) return;

  if (state.billing.isPro) {
    badge.className = 'badge badge--success';
    badge.textContent = t('ai.quotaPro');
    if (paywall) paywall.hidden = true;
    return;
  }

  const used = state.billing.aiQuestionsUsed ?? 0;
  const limit = state.billing.aiQuestionsLimit ?? 15;
  const limitReached = used >= limit;

  badge.className = limitReached ? 'badge badge--danger' : 'badge badge--warning';
  badge.textContent = t('ai.quotaFree', { used, limit });
  if (paywall) paywall.hidden = !limitReached;
}

function appendAiMessage(role, text) {
  const log = $('ai-chat-log');
  if (!log) return;
  const msg = document.createElement('div');
  msg.className = `ai-msg ai-msg--${role}`;
  msg.textContent = text;
  log.appendChild(msg);
  log.scrollTop = log.scrollHeight;
}

async function submitAiQuestion(question) {
  const clean = question.trim();
  if (!clean) return;

  appendAiMessage('user', clean);
  $('ai-question-input').value = '';

  try {
    const res = await api.askAiTutor({ question: clean, lang: getLang() });
    appendAiMessage('bot', res.answer);
    state.billing = {
      ...state.billing,
      isPro: res.isPro,
      aiQuestionsUsed: res.aiQuestionsUsed,
      aiQuestionsLimit: res.aiQuestionsLimit,
      aiQuestionsRemaining: res.aiQuestionsRemaining,
    };
    renderBillingBadge();
  } catch (err) {
    if (err.code === 'quota_exceeded' || err.status === 402) {
      state.billing.aiQuestionsUsed = state.billing.aiQuestionsLimit;
      renderBillingBadge();
      appendAiMessage('bot', t('error.quota_exceeded'));
      $('payment-modal')?.open();
    } else {
      appendAiMessage('bot', errorMessage(err));
    }
  }
}

// Event Listeners
$('subject-select').addEventListener('change', async () => {
  populateTopicSelect();
  await loadTopicExercises($('topic-select').value);
});

$('topic-select').addEventListener('change', async (event) => {
  await loadTopicExercises(event.target.value);
});

$('curriculum-filter-subject')?.addEventListener('change', () => {
  populateGradeFilter();
  renderCurriculumTable();
});

$('curriculum-filter-grade')?.addEventListener('change', () => {
  renderCurriculumTable();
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
      let msg = t('practice.correct');
      if (state.activeAssignmentId) {
        await api.completeAssignment(state.activeAssignmentId).catch(() => null);
        msg += ' ' + t('practice.assignmentCompleted');
        state.activeAssignmentId = null;
      }
      showAlert(alertEl, 'success', msg);
      $('solution-box').hidden = false;
    } else {
      showAlert(alertEl, 'danger', t('practice.incorrect'));
      $('hint-box').hidden = false;
    }
  } catch (err) {
    showAlert(alertEl, 'danger', errorMessage(err));
  }
});

$('ai-ask-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  await submitAiQuestion($('ai-question-input').value);
});

document.querySelectorAll('[data-ai-quick]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    await submitAiQuestion(btn.textContent);
  });
});

$('ai-upgrade-btn')?.addEventListener('click', () => {
  $('payment-modal')?.open();
});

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

document.addEventListener('subscriptionchange', () => refreshBillingStatus());
document.addEventListener('langchange', () => {
  populateTopicSelect();
  populateGradeFilter();
  renderCurriculumTable();
  renderCurrentProblem();
  renderBillingBadge();
  const chatLog = $('ai-chat-log');
  if (chatLog && chatLog.children.length === 1 && chatLog.children[0].classList.contains('ai-msg--bot')) {
    chatLog.children[0].textContent = t('ai.welcome');
  }
  renderIcons();
});

initHome();
