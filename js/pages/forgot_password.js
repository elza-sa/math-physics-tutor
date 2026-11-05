import '../main.js';
import { api } from '../api.js';
import { t } from '../i18n.js';
import { $, showAlert, hideAlert, errorMessage } from '../utils.js';

const form = $('forgot-form');
const errorEl = $('auth-error');
const successEl = $('auth-success');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  hideAlert(errorEl);
  hideAlert(successEl);

  const email = $('email').value.trim();
  try {
    const res = await api.forgotPassword(email);
    showAlert(successEl, 'success', res.message || t('common.success'));
    form.reset();
  } catch (err) {
    showAlert(errorEl, 'danger', errorMessage(err));
  }
});

