import '../main.js';
import { api } from '../api.js';
import { $, showAlert, hideAlert, errorMessage } from '../utils.js';

const form = $('sign-in-form');
const alertEl = $('auth-error');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  hideAlert(alertEl);

  const email = $('email').value.trim();
  const password = $('password').value;

  try {
    const user = await api.signIn({ email, password });
    if (user.role === 'teacher' || user.role === 'admin') {
      location.href = 'dashboard.html';
    } else {
      location.href = 'account.html';
    }
  } catch (err) {
    showAlert(alertEl, 'danger', errorMessage(err));
  }
});

// Demo accounts autofill & submit
$('demo-student')?.addEventListener('click', () => {
  $('email').value = 'student@tutor.local';
  $('password').value = 'student123';
  form.requestSubmit();
});

$('demo-teacher')?.addEventListener('click', () => {
  $('email').value = 'teacher@tutor.local';
  $('password').value = 'teacher123';
  form.requestSubmit();
});

$('demo-admin')?.addEventListener('click', () => {
  $('email').value = 'admin@tutor.local';
  $('password').value = 'admin123';
  form.requestSubmit();
});

