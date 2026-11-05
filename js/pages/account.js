import '../main.js';
import { api } from '../api.js';
import { t } from '../i18n.js';
import { $, esc, formatDateTime, requireUser, statusBadge } from '../utils.js';

let currentUser = null;

async function initAccount() {
  currentUser = await requireUser();
  if (!currentUser) return;

  renderUserInfo();
  await renderProgress();
  await renderRecommendations();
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

  body.innerHTML = history.map((item) => `
    <tr>
      <td>${esc(item.topicId)}</td>
      <td>${esc(item.prompt)}</td>
      <td><code>${esc(item.submittedAnswer)}</code></td>
      <td>${statusBadge(item.isCorrect ? 'correct' : 'incorrect')}</td>
      <td>${esc(formatDateTime(item.submittedAt))}</td>
    </tr>`).join('');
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
        <h4 style="margin: 0">${esc(r.topic.title)}</h4>
        <span class="badge">${esc(t(`diff.${r.topic.difficulty}`))}</span>
      </div>
      <p class="text-sm text-muted">${esc(r.reason)}</p>
      <div>
        <a href="home.html#practice" class="btn btn--sm">
          ${esc(t('table.practiceAction'))}
        </a>
      </div>
    </div>`).join('');
}

document.addEventListener('langchange', () => {
  if (currentUser) {
    renderUserInfo();
    renderProgress();
    renderRecommendations();
  }
});

initAccount();

