import '../main.js';
import { api } from '../api.js';
import { $, showAlert, hideAlert, errorMessage } from '../utils.js';

const form = $('sign-up-form');
const alertEl = $('auth-error');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  hideAlert(alertEl);

  const username = $('username').value.trim();
  const email = $('email').value.trim();
  const password = $('password').value;
  const role = $('role').value;

  try {
    const user = await api.signUp({ username, email, password, role });
    if (user.role === 'teacher' || user.role === 'admin') {
      location.href = 'dashboard.html';
    } else {
      location.href = 'account.html';
    }
  } catch (err) {
    showAlert(alertEl, 'danger', errorMessage(err));
  }
});

