import './components/app-header.js';
import './components/app-footer.js';
import './components/app-modal.js';
import { applyTranslations } from './i18n.js';
import { renderIcons } from './icons.js';

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  renderIcons();
});

document.addEventListener('langchange', () => {
  applyTranslations();
  renderIcons();
});

