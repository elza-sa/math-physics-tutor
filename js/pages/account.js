import '../main.js';
import '../components/payment-modal.js';
import { api } from '../api.js';
import { t } from '../i18n.js';
import { locTopic, locExercise, locRecommendationReason } from '../curriculum-i18n.js';
import { $, esc, formatDateTime, requireUser, statusBadge } from '../utils.js';

let currentUser = null;
let topicMap = new Map();

async function initAccount() {
  currentUser = await requireUser();
  if (!currentUser) return;

  const topics = await api.getTopics().catch(() => []);
  topicMap = new Map(topics.map((item) => [item.id, item]));

  renderUserInfo();
  await renderProgress();
  await renderRecommendations();
  await renderBilling();
}

function renderUserInfo() {
  $('info-email').textContent = currentUser.email;
  $('info-username').textContent = currentUser.username;
  $('info-role').textContent = t(`auth.role${currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}`);
  $('info-joined').textContent = formatDateTime(currentUser.created_at);
}

async function renderProgress() {
  const data = await api.getMyProgress().catch(() => ({ history: [], stats: { solved: 0, accuracy: 0, points: 0 } }));
  const { history, stats } = data;

  $('stat-solved').textContent = stats.solved;
  $('stat-accuracy').textContent = `${stats.accuracy}%`;
  $('stat-points').textContent = stats.points;

  const body = $('history-body');
  if (!body) return;

  if (history.length === 0) {
    body.innerHTML = `<tr><td colspan="5" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = history.map((item) => {
    const topicObj = topicMap.get(item.topicId) || { id: item.topicId, title: item.topicId };
    const topicTitle = locTopic(topicObj).title;
    const promptText = locExercise({ id: item.exerciseId, prompt: item.prompt }).prompt;
    return `
    <tr>
      <td>${esc(topicTitle)}</td>
      <td>${esc(promptText)}</td>
      <td><code>${esc(item.submittedAnswer)}</code></td>
      <td>${statusBadge(item.isCorrect ? 'correct' : 'incorrect')}</td>
      <td>${esc(formatDateTime(item.submittedAt))}</td>
    </tr>`;
  }).join('');
}

async function renderRecommendations() {
  const recs = await api.getMyRecommendations().catch(() => []);
  const container = $('recommendations-list');
  if (!container) return;

  if (recs.length === 0) {
    container.innerHTML = `<p class="text-muted">${esc(t('common.empty'))}</p>`;
    return;
  }

  container.innerHTML = recs.map((r) => `
    <div class="card stack-sm">
      <div class="cluster" style="justify-content: space-between">
        <h4 style="margin: 0">${esc(locTopic(r.topic).title)}</h4>
        <span class="badge">${esc(t(`diff.${r.topic.difficulty}`))}</span>
      </div>
      <p class="text-sm text-muted">${esc(locRecommendationReason(r))}</p>
      <div>
        <a href="home.html#practice" class="btn btn--sm">
          ${esc(t('table.practiceAction'))}
        </a>
      </div>
    </div>`).join('');
}

async function renderBilling() {
  const billing = await api.getBillingStatus().catch(() => ({
    plan: 'free',
    isPro: false,
    aiQuestionsUsed: 0,
    aiQuestionsLimit: 15,
    payments: [],
  }));

  const badge = $('billing-plan-badge');
  if (badge) {
    badge.className = billing.isPro ? 'badge badge--success' : 'badge badge--warning';
    badge.textContent = billing.isPro ? 'PRO · €5/mo' : 'FREE';
  }

  $('billing-plan-name').textContent = t(billing.isPro ? 'billing.planPro' : 'billing.planFree');
  $('billing-ai-usage').textContent = billing.isPro
    ? `${billing.aiQuestionsUsed ?? 0} (∞)`
    : `${billing.aiQuestionsUsed ?? 0} / ${billing.aiQuestionsLimit ?? 15}`;
  $('billing-formulas-access').textContent = t(billing.isPro ? 'billing.accessFull' : 'billing.accessLimited');

  const validRow = $('billing-valid-row');
  if (validRow) {
    validRow.hidden = !billing.subscriptionExpiresAt;
    $('billing-valid-until').textContent = billing.subscriptionExpiresAt ? formatDateTime(billing.subscriptionExpiresAt) : '–';
  }

  const upgradeBtn = $('account-upgrade-btn');
  const cancelBtn = $('account-cancel-btn');
  if (upgradeBtn) upgradeBtn.hidden = billing.isPro;
  if (cancelBtn) cancelBtn.hidden = !billing.isPro || currentUser.role !== 'student';

  const body = $('billing-history-body');
  if (!body) return;
  const payments = billing.payments || [];
  if (payments.length === 0) {
    body.innerHTML = `<tr><td colspan="5" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = payments.map((p) => `
    <tr>
      <td>${esc(formatDateTime(p.paidAt))}</td>
      <td>${esc(t('payment.planName'))}</td>
      <td><strong>€${Number(p.amountEur || 5).toFixed(2)}</strong></td>
      <td>•••• ${esc(p.cardLast4)}</td>
      <td><span class="badge badge--success">${esc(t('billing.statusPaid'))}</span></td>
    </tr>`).join('');
}

$('account-upgrade-btn')?.addEventListener('click', () => {
  $('payment-modal')?.open();
});

$('account-cancel-btn')?.addEventListener('click', async () => {
  await api.cancelPro().catch(() => null);
  await renderBilling();
});

document.addEventListener('subscriptionchange', () => renderBilling());
document.addEventListener('langchange', () => {
  if (currentUser) {
    renderUserInfo();
    renderProgress();
    renderRecommendations();
    renderBilling();
  }
});

initAccount();
