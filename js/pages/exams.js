import '../main.js';
import '../components/payment-modal.js';
import { api } from '../api.js';
import { applyTranslations, getLang, t } from '../i18n.js';
import { locExamTask, locExamTopic } from '../exam-tasks-data.js';
import { renderIcons } from '../icons.js';
import { $, esc } from '../utils.js';

const state = {
  items: [],
  years: [2021, 2022, 2023, 2024, 2025, 2026],
  topics: { math: [], physics: [] },
  mode: sessionStorage.getItem('examSolveMode') || 'practice',
};

const MODE_HELP = {
  practice: 'exams.modePracticeHelp',
  exam: 'exams.modeExamHelp',
  review: 'exams.modeReviewHelp',
};

function currentFilters() {
  return {
    subject: $('exam-subject-filter')?.value,
    grade: $('exam-grade-filter')?.value,
    year: $('exam-year-filter')?.value,
    examLevel: $('exam-level-filter')?.value,
    topic: $('exam-topic-filter')?.value,
    difficulty: $('exam-diff-filter')?.value,
    status: $('exam-status-filter')?.value,
    q: $('exam-search')?.value.trim(),
    mode: state.mode,
  };
}

function fillSelect(id, options, allKey, labelFn = (v) => v) {
  const select = $(id);
  if (!select) return;
  const current = select.value;
  select.innerHTML = `<option value="all">${esc(t(allKey))}</option>` +
    options.map((value) => `<option value="${esc(value)}">${esc(labelFn(value))}</option>`).join('');
  if ([...select.options].some((o) => o.value === current)) select.value = current;
}

function difficultyLabel(diff) {
  if (diff === 'easy') return t('exams.diffEasy');
  if (diff === 'hard') return t('exams.diffHard');
  return t('exams.diffMedium');
}

function statusLabel(status) {
  if (status === 'solved') return t('exams.statusSolved');
  if (status === 'started') return t('exams.statusStarted');
  return t('exams.statusUnsolved');
}

function renderMode() {
  document.querySelectorAll('#exam-mode-switch [data-mode]').forEach((btn) => {
    const active = btn.dataset.mode === state.mode;
    btn.classList.toggle('btn--secondary', !active);
  });
  const help = $('exam-mode-help');
  const helpKey = MODE_HELP[state.mode] || MODE_HELP.practice;
  if (help) {
    help.dataset.i18n = helpKey;
    help.textContent = t(helpKey);
  }
}

function renderCatalog() {
  const container = $('exams-list');
  if (!container) return;
  if (!state.items.length) {
    container.innerHTML = `<p class="empty">${esc(t('exams.empty'))}</p>`;
    return;
  }

  const lang = getLang();
  container.innerHTML = state.items.map((rawItem) => {
    const item = locExamTask(rawItem, lang);
    const subj = item.subject === 'physics' ? t('practice.subjectPhysics') : t('practice.subjectMath');
    const href = `exam-task.html?id=${encodeURIComponent(item.id)}&mode=${encodeURIComponent(state.mode)}`;
    return `
      <article class="card exam-card stack-sm">
        <div class="cluster" style="justify-content: space-between;">
          <span class="badge ${item.subject === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(subj)}</span>
          <span class="badge">${esc(item.isDemo ? 'DEMO' : (item.year || ''))}</span>
        </div>
        <h2 class="h3" style="margin: 0;">${esc(item.number)} · ${esc(item.title)}</h2>
        <p class="text-sm text-muted" style="margin: 0;">
          ${esc(t('exams.gradeValue', { grade: item.grade }))}
          · ${esc(item.year || '—')}
          · ${esc(item.examLevel || '')}
        </p>
        <div class="cluster">
          ${(item.topics || []).map((topic) => `<span class="badge">${esc(locExamTopic(topic, lang))}</span>`).join('')}
          <span class="badge">${esc(difficultyLabel(item.difficulty))}</span>
          <span class="badge">${esc(item.maxPoints)} ${esc(t('exams.points'))}</span>
          <span class="badge ${item.solveStatus === 'solved' ? 'badge--success' : ''}">${esc(statusLabel(item.solveStatus))}</span>
        </div>
        <a class="btn btn--sm" href="${href}">
          <span data-icon="target"></span>${esc(t('exams.openTask'))}
        </a>
      </article>`;
  }).join('');
  renderIcons(container);
}

async function loadCatalog() {
  const filters = currentFilters();
  const [items, yearsPayload, topicsPayload] = await Promise.all([
    api.getExamTasks(filters).catch(() => []),
    api.getExamTaskYears().catch(() => ({ years: [] })),
    api.getExamTaskTopics().catch(() => ({ math: [], physics: [] })),
  ]);
  state.items = Array.isArray(items) ? items : [];
  const apiYears = yearsPayload.years || [];
  state.years = [...new Set([2021, 2022, 2023, 2024, 2025, 2026, ...apiYears])].sort((a, b) => b - a);
  state.topics = topicsPayload;

  const lang = getLang();
  fillSelect('exam-year-filter', state.years.map(String), 'exams.allYears');
  const levels = [...new Set(state.items.map((i) => i.examLevel).filter(Boolean))];
  const levelMap = new Map(state.items.map((i) => [i.examLevel, locExamTask(i, lang).examLevel]));
  fillSelect('exam-level-filter', levels, 'exams.allLevels', (v) => levelMap.get(v) || v);
  const subject = $('exam-subject-filter')?.value;
  const topicPool = subject === 'physics' ? state.topics.physics : subject === 'math' ? state.topics.math : [...(state.topics.math || []), ...(state.topics.physics || [])];
  fillSelect('exam-topic-filter', [...new Set(topicPool)], 'exams.allTopics', (v) => locExamTopic(v, lang));
  renderCatalog();
}

function bindFilters() {
  ['exam-subject-filter', 'exam-grade-filter', 'exam-year-filter', 'exam-level-filter', 'exam-topic-filter', 'exam-diff-filter', 'exam-status-filter']
    .forEach((id) => $(id)?.addEventListener('change', loadCatalog));
  $('exam-search')?.addEventListener('input', () => {
    clearTimeout(bindFilters._t);
    bindFilters._t = setTimeout(loadCatalog, 200);
  });
}

$('exam-mode-switch')?.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-mode]');
  if (!btn) return;
  state.mode = btn.dataset.mode;
  sessionStorage.setItem('examSolveMode', state.mode);
  renderMode();
  loadCatalog();
});

$('exams-plus-btn')?.addEventListener('click', () => $('payment-modal')?.open('plus'));

document.addEventListener('langchange', () => {
  applyTranslations();
  renderMode();
  loadCatalog();
});

applyTranslations();
renderMode();
bindFilters();
loadCatalog();
