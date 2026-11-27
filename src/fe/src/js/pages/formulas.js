import '../main.js';
import '../components/payment-modal.js';
import { api } from '../api.js';
import { FORMULAS } from '../formulas-data.js';
import { getLang, t } from '../i18n.js';
import { renderIcons } from '../icons.js';
import { $, esc } from '../utils.js';

const state = {
  plan: 'free',
  isPro: false,
  isPlus: false,
  formulas: [],
  activeFormulaId: null,
};

function loc(field) {
  if (!field || typeof field === 'string') return field || '';
  const lang = getLang();
  return field[lang] || field.lv || field.en || '';
}

function getFilteredFormulas() {
  const subj = $('formula-subject').value;
  const level = $('formula-level').value;
  const query = $('formula-search').value.trim().toLowerCase();

  return state.formulas.filter((f) => {
    if (subj !== 'all' && f.subject !== subj) return false;
    if (level !== 'all' && f.level !== level) return false;
    if (query) {
      const hay = `${loc(f.title)} ${loc(f.category)} ${f.expression} ${loc(f.variables)} ${loc(f.whenToUse)} ${loc(f.watchOut)}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

async function loadFormulas() {
  const data = await api.getFormulas().catch(() => ({ plan: 'free', isPro: false, isPlus: false, formulas: [] }));
  state.plan = data.plan || (data.isPro ? 'pro' : 'free');
  state.isPro = Boolean(data.isPro);
  state.isPlus = Boolean(data.isPlus);
  state.formulas = Array.isArray(data.formulas) && data.formulas.length > 0
    ? data.formulas
    : FORMULAS.map((f) => ({ ...f, locked: !state.isPro && !f.preview }));

  renderPaywallState();
  renderInteractiveSheet();
  renderFormulas();

  // Deep-link support from exercise hints (?formula=math-quadratic)
  const targetId = new URLSearchParams(location.search).get('formula');
  if (targetId && !state.activeFormulaId) {
    const match = state.formulas.find((f) => f.id === targetId);
    if (match) {
      openFormulaExplanation(match.id);
    }
  }
}

function renderPaywallState() {
  const paywall = $('formulas-paywall');
  const badge = $('formulas-plan-badge');
  if (paywall) paywall.hidden = state.isPro;
  if (badge) {
    badge.className = state.isPro ? 'badge badge--success' : 'badge badge--warning';
    badge.textContent = state.isPlus ? 'PLUS · €12/mo' : t(state.isPro ? 'formulas.unlockedBadge' : 'formulas.previewBadge');
  }
}

function renderInteractiveSheet() {
  const container = $('formula-sheet-tiles');
  if (!container) return;
  const filtered = getFilteredFormulas();

  if (filtered.length === 0) {
    container.innerHTML = `<p class="empty">${esc(t('common.empty'))}</p>`;
    return;
  }

  container.innerHTML = filtered.map((f) => {
    const isPhys = f.subject === 'physics';
    const isLocked = !state.isPro && !f.preview;
    return `
      <button type="button" class="formula-tile ${isPhys ? 'formula-tile--physics' : ''}" data-explain-formula="${esc(f.id)}">
        <div class="cluster" style="justify-content: space-between; width: 100%;">
          <small class="text-muted">${esc(loc(f.category))}</small>
          ${isLocked
            ? `<span class="badge badge--warning"><span data-icon="lock"></span> Pro</span>`
            : `<span class="badge badge--success">${esc(t('formulas.previewBadge'))}</span>`}
        </div>
        <strong>${esc(loc(f.title))}</strong>
        <div class="formula-tile__expr">${esc(f.expression)}</div>
      </button>`;
  }).join('');

  renderIcons(container);
}

function renderFormulas() {
  const container = $('formulas-grid');
  if (!container) return;
  const filtered = getFilteredFormulas();

  if (filtered.length === 0) {
    container.innerHTML = `<p class="empty">${esc(t('common.empty'))}</p>`;
    return;
  }

  container.innerHTML = filtered.map((f) => {
    const subjLabel = f.subject === 'math' ? t('practice.subjectMath') : t('practice.subjectPhysics');
    const levelKey = f.level === 'basic' ? 'formulas.levelBasic' : f.level === 'secondary1' ? 'formulas.levelSecondaryI' : 'formulas.levelSecondaryII';
    const isLocked = !state.isPro && !f.preview;

    return `
      <article class="card formula-card ${isLocked ? 'formula-card--locked' : ''}">
        <div class="cluster" style="justify-content: space-between;">
          <span class="badge ${f.subject === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(subjLabel)} · ${esc(loc(f.category))}</span>
          <span class="badge">${esc(t(levelKey))}</span>
        </div>
        <h3 style="margin: 0;">${esc(loc(f.title))}</h3>
        <div class="formula-expr">${esc(f.expression)}</div>

        <div class="stack-sm text-sm">
          <div>
            <strong>${esc(t('formulas.whatIsWhat'))}:</strong>
            <p class="text-muted" style="margin: var(--space-1) 0 0;">${esc(loc(f.variables))}</p>
          </div>
          ${!isLocked ? `
            <div>
              <strong>${esc(t('formulas.whenToUse'))}:</strong>
              <p class="text-muted" style="margin: var(--space-1) 0 0;">${esc(loc(f.whenToUse))}</p>
            </div>
            <div>
              <strong>${esc(t('formulas.watchOut'))}:</strong>
              <p class="text-muted" style="margin: var(--space-1) 0 0;">${esc(loc(f.watchOut))}</p>
            </div>
          ` : `
            <p class="text-sm text-muted" style="margin: 0;">${esc(t('formulas.proDetailLocked'))}</p>
          `}
        </div>

        <div class="cluster" style="margin-top: auto;">
          <button type="button" class="btn btn--sm btn--secondary" data-explain-formula="${esc(f.id)}">
            <span data-icon="lightbulb"></span>${esc(t('formulas.clickHint'))}
          </button>
          ${isLocked ? `
            <button type="button" class="btn btn--sm" data-open-checkout="pro">
              <span data-icon="card"></span>${esc(t('formulas.unlockBtn'))}
            </button>
          ` : ''}
        </div>
      </article>`;
  }).join('');

  renderIcons(container);
}

function openFormulaExplanation(formulaId) {
  const f = state.formulas.find((item) => item.id === formulaId);
  if (!f) return;
  state.activeFormulaId = formulaId;

  const modal = $('formula-explain-modal');
  const titleEl = modal?.querySelector('.modal__title');
  const bodyEl = $('formula-explain-body');
  if (!modal || !bodyEl) return;

  if (titleEl) titleEl.textContent = loc(f.title);
  const isLocked = !state.isPro && !f.preview;

  bodyEl.innerHTML = `
    <div class="cluster" style="justify-content: space-between;">
      <span class="badge ${f.subject === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(loc(f.category))}</span>
      ${isLocked
        ? `<span class="badge badge--warning"><span data-icon="lock"></span> ${esc(t('formulas.lockedBadge'))}</span>`
        : `<span class="badge badge--success">${esc(t('formulas.unlockedBadge'))}</span>`}
    </div>
    <div class="formula-expr">${esc(f.expression)}</div>

    <div class="formula-explain-block stack-sm">
      <strong>1. ${esc(t('formulas.whatIsWhat'))}</strong>
      <p class="text-sm" style="margin: 0;">${esc(loc(f.variables))}</p>
    </div>

    ${!isLocked ? `
      <div class="formula-explain-block stack-sm">
        <strong>2. ${esc(t('formulas.whenToUse'))}</strong>
        <p class="text-sm" style="margin: 0;">${esc(loc(f.whenToUse))}</p>
      </div>
      <div class="formula-explain-block formula-explain-block--warn stack-sm">
        <strong>3. ${esc(t('formulas.watchOut'))}</strong>
        <p class="text-sm" style="margin: 0;">${esc(loc(f.watchOut))}</p>
      </div>
      <div class="formula-explain-block stack-sm">
        <strong>${esc(t('formulas.example'))}</strong>
        <pre style="margin: 0; white-space: pre-wrap; font-family: var(--font-family-mono); font-size: var(--font-size-sm);">${esc(loc(f.example))}</pre>
      </div>
    ` : `
      <div class="formula-explain-block formula-explain-block--locked stack-sm">
        <strong>2. ${esc(t('formulas.whenToUse'))} · 3. ${esc(t('formulas.watchOut'))}</strong>
        <p class="text-sm text-muted" style="margin: 0;">${esc(t('formulas.proDetailLocked'))}</p>
        <div class="cluster">
          <button type="button" class="btn btn--sm" data-open-checkout="pro">
            <span data-icon="card"></span>${esc(t('formulas.unlockBtn'))}
          </button>
          <button type="button" class="btn btn--sm btn--secondary" data-open-checkout="plus">
            ${esc(t('billing.upgradePlusBtn'))}
          </button>
        </div>
      </div>
    `}
  `;

  renderIcons(bodyEl);
  modal.open();
}

$('formula-subject').addEventListener('change', () => {
  renderInteractiveSheet();
  renderFormulas();
});
$('formula-level').addEventListener('change', () => {
  renderInteractiveSheet();
  renderFormulas();
});
$('formula-search').addEventListener('input', () => {
  renderInteractiveSheet();
  renderFormulas();
});

document.addEventListener('click', (e) => {
  const explainBtn = e.target.closest('[data-explain-formula]');
  if (explainBtn) {
    openFormulaExplanation(explainBtn.dataset.explainFormula);
    return;
  }
  const checkoutBtn = e.target.closest('[data-open-checkout]');
  if (checkoutBtn) {
    $('formula-explain-modal')?.close();
    $('payment-modal')?.open(checkoutBtn.dataset.openCheckout || 'pro');
  }
});

document.addEventListener('subscriptionchange', () => loadFormulas());
document.addEventListener('langchange', () => {
  renderPaywallState();
  renderInteractiveSheet();
  renderFormulas();
  if (state.activeFormulaId && !$('formula-explain-modal')?.querySelector('.modal-backdrop')?.hidden) {
    openFormulaExplanation(state.activeFormulaId);
  }
});

loadFormulas();
