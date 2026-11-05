import '../main.js';
import { api } from '../api.js';
import { t } from '../i18n.js';
import { $, showAlert, hideAlert, errorMessage } from '../utils.js';

const form = $('reset-form');
const errorEl = $('auth-error');
const successEl = $('auth-success');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  hideAlert(errorEl);
  hideAlert(successEl);

  const password = $('password').value;
  const confirmPassword = $('confirm-password').value;

  if (password !== confirmPassword) {
    showAlert(errorEl, 'danger', 'Passwords do not match');
    return;
  }

  try {
    const res = await api.resetPassword({ password });
    showAlert(successEl, 'success', res.message || t('common.success'));
    setTimeout(() => {
      location.href = 'sign_in.html';
    }, 1500);
  } catch (err) {
    showAlert(errorEl, 'danger', errorMessage(err));
  }
});

