import '../main.js';
import '../components/payment-modal.js';
import { api } from '../api.js';
import { t } from '../i18n.js';
import { renderIcons } from '../icons.js';
import { locExercise } from '../curriculum-i18n.js';
import { $, esc, showAlert } from '../utils.js';

const state = {
  exams: [],
};

async function initExams() {
  state.exams = await api.getExercises(null, 'exam').catch(() => []);
  populateLevels();
  renderExams();
}

function populateLevels() {
  const select = $('exam-level-filter');
  if (!select) return;
  const levels = Array.from(new Set(state.exams.map((e) => e.examLevel).filter(Boolean)));
  select.innerHTML = `<option value="all">${esc(t('exams.allLevels'))}</option>` +
    levels.map((lvl) => `<option value="${esc(lvl)}">${esc(lvl)}</option>`).join('');
}

function renderExams() {
  const container = $('exams-list');
  if (!container) return;

  const subj = $('exam-subject-filter').value;
  const lvl = $('exam-level-filter').value;

  const filtered = state.exams.filter((e) => {
    if (subj !== 'all' && (e.subject || e.subjectSlug) !== subj) return false;
    if (lvl !== 'all' && e.examLevel !== lvl) return false;
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p class="empty">${esc(t('common.empty'))}</p>`;
    return;
  }

  container.innerHTML = filtered.map((ex) => {
    const locEx = locExercise(ex);
    const subj = ex.subject || ex.subjectSlug || 'math';
    const stepsHtml = (locEx.explanation || '')
      .split('\n')
      .filter(Boolean)
      .map((line) => `<li>${esc(line)}</li>`)
      .join('');

    return `
    <article class="card stack" data-exam-card="${esc(ex.id)}">
      <div class="cluster" style="justify-content: space-between;">
        <span class="badge ${subj === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(subj === 'math' ? t('practice.subjectMath') : t('practice.subjectPhysics'))}</span>
        <span class="badge">${esc(ex.examLevel || 'Skola 2030 CE')}</span>
      </div>
      <p class="problem-prompt" style="margin: 0;">${esc(locEx.prompt)}</p>

      <form class="cluster exam-solve-form" data-exam-id="${esc(ex.id)}" novalidate>
        <input class="input" style="flex: 1;" required data-i18n-placeholder="practice.answerPlaceholder" placeholder="${esc(t('practice.answerPlaceholder'))}">
        <button type="submit" class="btn">
          <span data-icon="check"></span><span>${esc(t('practice.submit'))}</span>
        </button>
      </form>

      <div class="exam-alert" role="alert" hidden></div>

      <div class="cluster">
        <button type="button" class="btn btn--sm btn--secondary" data-toggle-hint="${esc(ex.id)}">
          <span data-icon="lightbulb"></span>${esc(t('practice.hintBtn'))}
        </button>
        ${ex.formulaRef ? `
          <a href="formulas.html?formula=${encodeURIComponent(ex.formulaRef)}" class="btn btn--sm btn--ghost">
            <span data-icon="book"></span>${esc(t('formulas.openFormulaBtn'))}
          </a>
        ` : ''}
      </div>

      <div class="alert alert--warning exam-hint" hidden>
        ${esc(locEx.hint)}
      </div>

      <details>
        <summary>${esc(t('exams.showSteps'))}</summary>
        <div class="solution-steps" style="margin-top: var(--space-3);">
          <ol>${stepsHtml}</ol>
        </div>
      </details>
    </article>`;
  }).join('');

  renderIcons(container);
}

$('exam-subject-filter')?.addEventListener('change', renderExams);
$('exam-level-filter')?.addEventListener('change', renderExams);
$('exams-plus-btn')?.addEventListener('click', () => $('payment-modal')?.open('plus'));

$('exams-list')?.addEventListener('click', (e) => {
  const hintBtn = e.target.closest('[data-toggle-hint]');
  if (hintBtn) {
    const card = hintBtn.closest('[data-exam-card]');
    const hintBox = card?.querySelector('.exam-hint');
    if (hintBox) hintBox.hidden = !hintBox.hidden;
  }
});

$('exams-list')?.addEventListener('submit', async (e) => {
  const form = e.target.closest('.exam-solve-form');
  if (!form) return;
  e.preventDefault();

  const card = form.closest('[data-exam-card]');
  const input = form.querySelector('input');
  const alertEl = card?.querySelector('.exam-alert');
  const answer = input.value.trim();
  if (!answer) {
    input.focus();
    return;
  }

  try {
    const res = await api.solveExercise({ exerciseId: Number(form.dataset.examId), submittedAnswer: answer });
    showAlert(alertEl, res.isCorrect ? 'success' : 'danger', t(res.isCorrect ? 'practice.correct' : 'practice.incorrect'));
  } catch (err) {
    showAlert(alertEl, 'danger', err.message || t('error.generic'));
  }
});

document.addEventListener('langchange', () => {
  populateLevels();
  renderExams();
});

initExams();
