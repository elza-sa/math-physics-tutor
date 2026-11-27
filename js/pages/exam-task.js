import '../main.js';
import '../components/payment-modal.js';
import { api } from '../api.js';
import { applyTranslations, getLang, t } from '../i18n.js';
import { renderIcons } from '../icons.js';
import { $, esc, errorMessage, hideAlert, showAlert } from '../utils.js';
import { locExamSolution, locExamTask, locField } from '../exam-tasks-data.js';

const params = new URLSearchParams(location.search);
const taskId = params.get('id');
const VALID_MODES = ['practice', 'exam', 'review'];
const initialMode = VALID_MODES.includes(params.get('mode'))
  ? params.get('mode')
  : (sessionStorage.getItem('examSolveMode') || 'practice');

const state = {
  task: null,
  hintsPayload: null,
  solutionPayload: null,
  mode: VALID_MODES.includes(initialMode) ? initialMode : 'practice',
  revealedHints: new Set(),
  solutionOpen: false,
  submitted: false,
  lastResult: null,
  elapsedSeconds: 0,
  timerHandle: null,
};

function renderLatex(container) {
  if (!container || typeof window.katex === 'undefined') return;
  container.querySelectorAll('.latex').forEach((el) => {
    const tex = el.dataset.tex || el.textContent;
    if (!tex) return;
    try {
      window.katex.render(tex, el, {
        throwOnError: false,
        displayMode: el.classList.contains('latex--block'),
      });
    } catch {
      // keep plain TeX fallback
    }
  });
}

function formatTimer(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function syncTimer() {
  if (state.timerHandle) {
    clearInterval(state.timerHandle);
    state.timerHandle = null;
  }
  const box = $('exam-timer-box');
  if (!box) return;
  const show = state.mode === 'exam';
  box.hidden = !show;
  box.textContent = formatTimer(state.elapsedSeconds);
  if (show && !state.submitted) {
    state.timerHandle = setInterval(() => {
      state.elapsedSeconds += 1;
      box.textContent = formatTimer(state.elapsedSeconds);
    }, 1000);
  }
}

function difficultyLabel(diff) {
  if (diff === 'easy') return t('exams.diffEasy');
  if (diff === 'hard') return t('exams.diffHard');
  return t('exams.diffMedium');
}

function renderTaskHeader() {
  const item = locExamTask(state.task, getLang());
  if (!item) return;
  const subj = item.metadata?.subject === 'physics' ? t('practice.subjectPhysics') : t('practice.subjectMath');
  const badges = $('exam-task-badges');
  if (badges) {
    badges.innerHTML = [
      `<span class="badge ${item.metadata?.subject === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(subj)}</span>`,
      `<span class="badge">${esc(item.isDemo ? 'DEMO' : (item.source?.year || ''))}</span>`,
      `<span class="badge">${esc(difficultyLabel(item.metadata?.difficulty))}</span>`,
      `<span class="badge">${esc(item.task?.maxPoints ?? 0)} ${esc(t('exams.points'))}</span>`,
    ].join('');
  }

  const titleEl = $('exam-task-title');
  if (titleEl) {
    const num = item.task?.number ? `${item.task.number} · ` : '';
    titleEl.textContent = `${num}${item.task?.title || item.id}`;
  }

  const metaEl = $('exam-task-meta');
  if (metaEl) {
    const parts = [
      item.metadata?.grade ? t('exams.gradeValue', { grade: item.metadata.grade }) : '',
      item.source?.year || '',
      item.metadata?.examLevel || '',
      item.metadata?.skola2030 || '',
    ].filter(Boolean);
    metaEl.textContent = parts.join(' · ');
  }

  const demoBanner = $('exam-demo-banner');
  if (demoBanner) demoBanner.hidden = !item.isDemo;

  const promptEl = $('exam-task-prompt');
  if (promptEl) promptEl.textContent = item.task?.prompt || '';

  const imgBox = $('exam-task-images');
  const images = item.task?.images || [];
  if (imgBox) {
    if (images.length) {
      imgBox.hidden = false;
      imgBox.innerHTML = images.map((img) => {
        const src = typeof img === 'string' ? img : img.url;
        const alt = typeof img === 'string' ? '' : (img.caption || img.alt || '');
        return `<figure class="stack-sm"><img src="${esc(src)}" alt="${esc(alt)}" style="max-width:100%; border-radius: var(--radius-md);">${alt ? `<figcaption class="text-sm text-muted">${esc(alt)}</figcaption>` : ''}</figure>`;
      }).join('');
    } else {
      imgBox.hidden = true;
      imgBox.innerHTML = '';
    }
  }
}

function renderModeButtons() {
  document.querySelectorAll('#exam-task-mode-switch [data-mode]').forEach((btn) => {
    const active = btn.dataset.mode === state.mode;
    btn.classList.toggle('btn--secondary', !active);
  });
}

function renderHints() {
  const lockedMsg = $('exam-hints-locked-msg');
  const list = $('exam-hints-list');
  if (!list || !lockedMsg) return;

  const isLocked = state.mode === 'exam' && !state.submitted;
  lockedMsg.hidden = !isLocked;
  list.hidden = isLocked;
  if (isLocked) return;

  const hints = state.hintsPayload?.hints || {};
  const lang = getLang();
  const levels = [
    { level: 1, label: t('examTask.hintLevel1') },
    { level: 2, label: t('examTask.hintLevel2') },
    { level: 3, label: t('examTask.hintLevel3') },
  ];

  list.innerHTML = levels.map(({ level, label }) => {
    const data = hints[level] || hints[String(level)];
    const open = state.revealedHints.has(level);
    let bodyHtml = '';
    if (open && data) {
      if (level === 1) {
        const section = locField(data.formulaSection, lang);
        const fname = locField(data.formulaName, lang);
        const text = locField(data.text, lang);
        bodyHtml = `
          ${section ? `<p class="text-sm text-muted" style="margin:0;"><strong>${esc(section)}</strong>${fname ? ` · ${esc(fname)}` : ''}</p>` : ''}
          ${data.latex ? `<div class="exam-step__latex"><span class="latex latex--block" data-tex="${esc(data.latex)}">${esc(data.latex)}</span></div>` : ''}
          ${text ? `<p style="margin:0;">${esc(text)}</p>` : ''}
          ${data.href ? `<a class="exam-hint__formula-link" href="${esc(data.href)}"><span data-icon="book"></span><span>${esc(t('examTask.formulaLink'))}</span></a>` : ''}
        `;
      } else if (level === 2) {
        bodyHtml = `<p style="margin:0;">${esc(locField(data.text, lang))}</p>`;
      } else if (level === 3) {
        bodyHtml = `<p style="margin:0;">${esc(t('examTask.solutionTitle'))}</p>`;
      }
    }

    return `
      <div class="exam-hint">
        <div class="exam-hint__header" data-hint-level="${level}">
          <span>${esc(label)}</span>
          <button type="button" class="btn btn--sm btn--secondary" data-reveal-hint="${level}">
            ${esc(open ? t('common.close') : t('examTask.revealHint'))}
          </button>
        </div>
        <div class="exam-hint__body" ${open ? '' : 'hidden'}>${bodyHtml}</div>
      </div>
    `;
  }).join('');

  renderIcons(list);
  renderLatex(list);
}

function renderFormulaHints() {
  const section = $('exam-formula-hints-section');
  const list = $('exam-formula-hints-list');
  if (!section || !list) return;

  const isLocked = state.mode === 'exam' && !state.submitted;
  section.hidden = isLocked;
  if (isLocked) return;

  const refs = state.hintsPayload?.formulaHints || state.solutionPayload?.formulaHints || [];
  const lang = getLang();
  if (!refs.length) {
    list.innerHTML = `<p class="text-sm text-muted" style="margin:0;">${esc(t('common.empty'))}</p>`;
    return;
  }

  list.innerHTML = refs.map((ref) => {
    if (ref.unresolved || !ref.formulaId) {
      return `
        <div class="exam-formula-ref exam-formula-ref--unresolved">
          <strong>${esc(t('examTask.formulaUnresolved'))}</strong>
          ${ref.why ? `<span class="text-muted">${esc(locField(ref.why, lang))}</span>` : ''}
        </div>
      `;
    }
    return `
      <div class="exam-formula-ref">
        <strong>${esc(locField(ref.title, lang))}</strong>
        ${ref.section ? `<span class="text-muted">${esc(locField(ref.section, lang))}</span>` : ''}
        ${ref.latex ? `<span class="latex" data-tex="${esc(ref.latex)}">${esc(ref.latex)}</span>` : ''}
        ${ref.why ? `<span>${esc(locField(ref.why, lang))}</span>` : ''}
        ${ref.href ? `<a href="${esc(ref.href)}">${esc(t('examTask.formulaLink'))}</a>` : ''}
      </div>
    `;
  }).join('');

  renderLatex(list);
}

function renderSourceInfo() {
  const box = $('exam-source-body');
  const localized = locExamTask(state.task, getLang());
  if (!box || !localized?.source) return;
  const s = localized.source;
  const rows = [
    `<div><strong>${esc(t('examTask.sourceOrg'))}:</strong> ${esc(s.organization || 'VIAA')}</div>`,
    s.year ? `<div><strong>${esc(t('examTask.sourceYear'))}:</strong> ${esc(s.year)}</div>` : '',
    s.pdfTitle ? `<div>${esc(s.pdfTitle)}${s.page ? ` (p. ${esc(s.page)})` : ''}</div>` : '',
    s.rightsCheck ? `<div><strong>${esc(t('examTask.sourceRights'))}:</strong> ${esc(s.rightsCheck)}</div>` : '',
    s.originalUrl ? `<div><a href="${esc(s.originalUrl)}" target="_blank" rel="noopener">VIAA</a></div>` : '',
  ].filter(Boolean);
  box.innerHTML = rows.join('');
}

async function ensureSolutionLoaded() {
  if (state.solutionPayload) return state.solutionPayload;
  state.solutionPayload = await api.getExamTaskSolution(taskId).catch(() => null);
  return state.solutionPayload;
}

async function renderSolutionAndCriteria() {
  const solSection = $('exam-solution-section');
  const solSteps = $('exam-solution-steps');
  const critSection = $('exam-criteria-section');
  const critBody = $('exam-criteria-body');
  if (!solSection || !solSteps || !critSection || !critBody) return;

  const canShowSection = state.mode !== 'exam' || state.submitted;
  solSection.hidden = !canShowSection;
  critSection.hidden = !canShowSection;
  if (!canShowSection) return;

  const toggleBtn = $('exam-toggle-solution-btn');
  if (toggleBtn) toggleBtn.hidden = state.solutionOpen;

  if (!state.solutionOpen && !state.submitted) {
    solSteps.hidden = true;
  }

  const rawPayload = await ensureSolutionLoaded();
  const payload = locExamSolution(taskId, rawPayload, getLang());
  if (!payload) return;

  const steps = payload.solution || [];
  if (state.solutionOpen) {
    solSteps.hidden = false;
    solSteps.innerHTML = steps.map((s) => `
      <div class="exam-step">
        <div class="exam-step__number">${esc(t('examTask.solutionStep', { n: s.step }))}</div>
        <p style="margin:0;">${esc(s.explanation)}</p>
        ${s.latex ? `<div class="exam-step__latex"><span class="latex latex--block" data-tex="${esc(s.latex)}">${esc(s.latex)}</span></div>` : ''}
        ${s.calculation ? `<div class="text-sm text-muted"><span class="latex" data-tex="${esc(s.calculation)}">${esc(s.calculation)}</span></div>` : ''}
        ${s.points ? `<div class="exam-step__points">+${esc(s.points)} ${esc(t('exams.points'))}</div>` : ''}
      </div>
    `).join('');
    renderLatex(solSteps);
  } else {
    solSteps.hidden = true;
  }

  const criteria = payload.criteria || [];
  critBody.innerHTML = criteria.map((c) => `
    <tr>
      <td><strong>${esc(c.name)}</strong></td>
      <td>${esc(c.explanation)}</td>
      <td>${esc(c.points)}</td>
      <td>${esc(c.alternatives || '—')}</td>
    </tr>
  `).join('');
}

function renderResult() {
  const box = $('exam-result');
  if (!box) return;
  if (!state.lastResult) {
    box.hidden = true;
    return;
  }
  const { isCorrect, score, maxPoints } = state.lastResult;
  box.hidden = false;
  box.className = `exam-result ${isCorrect ? 'exam-result--correct' : 'exam-result--incorrect'}`;
  const headline = isCorrect
    ? t('examTask.correct', { score, max: maxPoints })
    : t('practice.incorrect');
  const summary = state.mode === 'exam'
    ? `<div class="text-sm text-muted">${esc(t('examTask.examSummary'))}: ${esc(score)}/${esc(maxPoints)} ${esc(t('exams.points'))} · ${esc(t('examTask.timeSpent'))}: ${esc(formatTimer(state.elapsedSeconds))}</div>`
    : `<div class="text-sm text-muted">${esc(t('examTask.score'))}: ${esc(score)} / ${esc(maxPoints)}</div>`;
  box.innerHTML = `<strong>${esc(headline)}</strong>${summary}`;
}

function renderAll() {
  renderTaskHeader();
  renderModeButtons();
  syncTimer();
  renderHints();
  renderFormulaHints();
  renderSourceInfo();
  renderResult();
  renderSolutionAndCriteria();
}

async function init() {
  applyTranslations();
  if (!taskId) {
    showAlert($('exam-task-alert'), 'danger', t('common.empty'));
    return;
  }

  try {
    const [task, hintsPayload] = await Promise.all([
      api.getExamTask(taskId),
      api.getExamTaskHints(taskId).catch(() => ({ hints: {}, formulaHints: [] })),
    ]);
    state.task = task;
    state.hintsPayload = hintsPayload;
    $('exam-task-layout').hidden = false;
    hideAlert($('exam-task-alert'));
    renderAll();
  } catch (error) {
    showAlert($('exam-task-alert'), 'danger', errorMessage(error));
  }
}

$('exam-task-mode-switch')?.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-mode]');
  if (!btn) return;
  state.mode = btn.dataset.mode;
  sessionStorage.setItem('examSolveMode', state.mode);
  renderAll();
});

$('exam-hints-list')?.addEventListener('click', async (event) => {
  const btn = event.target.closest('[data-reveal-hint]');
  if (!btn) return;
  const level = Number(btn.dataset.revealHint);
  if (state.revealedHints.has(level)) {
    state.revealedHints.delete(level);
  } else {
    state.revealedHints.add(level);
    if (level === 3) {
      state.solutionOpen = true;
      await renderSolutionAndCriteria();
    }
  }
  renderHints();
});

$('exam-toggle-solution-btn')?.addEventListener('click', async () => {
  state.solutionOpen = true;
  await renderSolutionAndCriteria();
});

$('exam-answer-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const input = $('exam-answer-input');
  const submittedAnswer = input?.value.trim() || '';
  if (!submittedAnswer) return;

  try {
    const res = await api.submitExamTaskAttempt(taskId, {
      submittedAnswer,
      mode: state.mode,
      hintsUsed: state.revealedHints.size,
      durationSeconds: state.elapsedSeconds,
    });
    state.submitted = true;
    state.lastResult = res;
    if (state.mode === 'exam') {
      state.solutionOpen = true;
      $('exam-submit-btn').disabled = true;
      if (input) input.disabled = true;
    } else {
      $('exam-retry-btn').hidden = false;
    }
    syncTimer();
    renderResult();
    renderHints();
    renderFormulaHints();
    await renderSolutionAndCriteria();
  } catch (error) {
    showAlert($('exam-task-alert'), 'danger', errorMessage(error));
  }
});

$('exam-retry-btn')?.addEventListener('click', () => {
  const input = $('exam-answer-input');
  if (input) {
    input.disabled = false;
    input.value = '';
    input.focus();
  }
  $('exam-submit-btn').disabled = false;
  $('exam-retry-btn').hidden = true;
  state.lastResult = null;
  renderResult();
});

window.addEventListener('load', () => renderLatex(document.body));
document.addEventListener('langchange', () => {
  applyTranslations();
  if (state.task) renderAll();
});

init();
