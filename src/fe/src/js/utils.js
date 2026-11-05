import { getLang, t } from './i18n.js';
import { api } from './api.js';

export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

export const formatDateTime = (iso) => (iso
  ? new Intl.DateTimeFormat(getLang(), { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))
  : '–');

export function showAlert(el, type, text) {
  if (!el) return;
  el.className = `alert alert--${type}`;
  el.textContent = text;
  el.hidden = false;
}

export function hideAlert(el) {
  if (!el) return;
  el.hidden = true;
  el.textContent = '';
}

export function errorMessage(error) {
  const key = `error.${error.code}`;
  const message = t(key);
  return message === key ? (error.message || t('error.generic')) : message;
}

export const statusBadge = (status) => {
  const isCorrect = status === 'correct' || status === true;
  const type = isCorrect ? 'success' : 'danger';
  const label = isCorrect ? t('status.correct') : t('status.incorrect');
  return `<span class="badge badge--${type}">${esc(label)}</span>`;
};

// Redirects to sign_in.html (or home.html when role does not match). Returns the user or null.
export async function requireUser(role) {
  const user = await api.me();
  if (!user) {
    location.href = 'sign_in.html';
    return null;
  }
  if (role) {
    const allowed = Array.isArray(role) ? role.includes(user.role) : user.role === role;
    if (!allowed && user.role !== 'admin') {
      location.href = 'home.html';
      return null;
    }
  }
  return user;
}

export const $ = (id) => document.getElementById(id);

