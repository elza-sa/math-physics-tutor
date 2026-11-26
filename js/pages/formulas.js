import '../main.js';
import '../components/payment-modal.js';
import { api } from '../api.js';
import { FORMULAS } from '../formulas-data.js';
import { getLang, t } from '../i18n.js';
import { renderIcons } from '../icons.js';
import { $, esc } from '../utils.js';

const state = {
  isPro: false,
  formulas: [],
};

function loc(field) {
  if (!field || typeof field === 'string') return field || '';
  const lang = getLang();
  return field[lang] || field.lv || field.en || '';
}

async function loadFormulas() {
  const data = await api.getFormulas().catch(() => ({ isPro: false, formulas: [] }));
  state.isPro = Boolean(data.isPro);
  state.formulas = Array.isArray(data.formulas) && data.formulas.length > 0
    ? data.formulas
    : FORMULAS.map((f) => (state.isPro || f.preview
      ? { ...f, locked: false }
      : { id: f.id, subject: f.subject, level: f.level, preview: f.preview, category: f.category, title: f.title, expression: '••• Pro Plan (€5.00/month) •••', locked: true }));
  renderPaywallState();
  renderFormulas();
}

function renderPaywallState() {
  const paywall = $('formulas-paywall');
  const badge = $('formulas-plan-badge');
  if (paywall) paywall.hidden = state.isPro;
  if (badge) {
    badge.className = state.isPro ? 'badge badge--success' : 'badge badge--warning';
    badge.textContent = t(state.isPro ? 'formulas.unlockedBadge' : 'formulas.previewBadge');
  }
}

function renderFormulas() {
  const container = $('formulas-grid');
  if (!container) return;

  const subj = $('formula-subject').value;
  const level = $('formula-level').value;
  const query = $('formula-search').value.trim().toLowerCase();

  const filtered = state.formulas.filter((f) => {
    if (subj !== 'all' && f.subject !== subj) return false;
    if (level !== 'all' && f.level !== level) return false;
    if (query) {
      const hay = `${loc(f.title)} ${loc(f.category)} ${f.expression} ${loc(f.meaning)} ${loc(f.variables)}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p class="empty">${esc(t('common.empty'))}</p>`;
    return;
  }

  container.innerHTML = filtered.map((f) => {
    const subjLabel = f.subject === 'math' ? t('practice.subjectMath') : t('practice.subjectPhysics');
    const levelKey = f.level === 'basic' ? 'formulas.levelBasic' : f.level === 'secondary1' ? 'formulas.levelSecondaryI' : 'formulas.levelSecondaryII';

    if (f.locked) {
      return `
        <article class="card formula-card formula-card--locked">
          <div class="cluster" style="justify-content: space-between;">
            <span class="badge">${esc(subjLabel)} · ${esc(loc(f.category))}</span>
            <span class="badge badge--warning"><span data-icon="lock"></span> ${esc(t('formulas.lockedBadge'))}</span>
          </div>
          <h3 style="margin: 0;">${esc(loc(f.title))}</h3>
          <small class="text-muted">${esc(t(levelKey))}</small>
          <div class="formula-expr">${esc(f.expression)}</div>
          <p class="text-sm text-muted" style="margin: 0;">${esc(t('formulas.paywallText'))}</p>
          <button type="button" class="btn btn--sm btn--secondary" data-open-checkout>
            <span data-icon="card"></span>${esc(t('formulas.unlockBtn'))}
          </button>
        </article>`;
    }

    return `
      <article class="card formula-card">
        <div class="cluster" style="justify-content: space-between;">
          <span class="badge ${f.subject === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(subjLabel)} · ${esc(loc(f.category))}</span>
          <span class="badge">${esc(t(levelKey))}</span>
        </div>
        <h3 style="margin: 0;">${esc(loc(f.title))}</h3>
        <div class="formula-expr">${esc(f.expression)}</div>
        <div class="stack-sm text-sm">
          <div>
            <strong>${esc(t('formulas.meaning'))}:</strong>
            <p class="text-muted" style="margin: var(--space-1) 0 0;">${esc(loc(f.meaning))}</p>
          </div>
          <div>
            <strong>${esc(t('formulas.variables'))}:</strong>
            <p class="text-muted" style="margin: var(--space-1) 0 0;">${esc(loc(f.variables))}</p>
          </div>
          <div>
            <strong>${esc(t('formulas.example'))}:</strong>
            <p class="text-muted" style="margin: var(--space-1) 0 0;"><code>${esc(loc(f.example))}</code></p>
          </div>
        </div>
      </article>`;
  }).join('');

  renderIcons(container);
}

$('formula-subject').addEventListener('change', renderFormulas);
$('formula-level').addEventListener('change', renderFormulas);
$('formula-search').addEventListener('input', renderFormulas);

$('formulas-unlock-btn')?.addEventListener('click', () => {
  $('payment-modal')?.open();
});

$('formulas-grid').addEventListener('click', (e) => {
  if (e.target.closest('[data-open-checkout]')) {
    $('payment-modal')?.open();
  }
});

document.addEventListener('subscriptionchange', () => loadFormulas());
document.addEventListener('langchange', () => {
  renderPaywallState();
  renderFormulas();
});

loadFormulas();
