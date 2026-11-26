import { DEFAULT_LANG } from './config.js';
import en from './i18n/en.js';
import cs from './i18n/cs.js';
import lv from './i18n/lv.js';

export const LANGUAGES = [
  { code: 'lv', label: 'Latviešu' },
  { code: 'en', label: 'English' },
  { code: 'cs', label: 'Česky' },
];

const dictionaries = { en, cs, lv };
let lang = DEFAULT_LANG;

export function initI18n() {
  const stored = localStorage.getItem('lang');
  const browser = navigator.language?.slice(0, 2);
  lang = dictionaries[stored] ? stored : dictionaries[browser] ? browser : DEFAULT_LANG;
  document.documentElement.lang = lang;
}

export const getLang = () => lang;

export function setLang(code) {
  if (!dictionaries[code] || code === lang) return;
  lang = code;
  localStorage.setItem('lang', code);
  document.documentElement.lang = code;
  document.dispatchEvent(new CustomEvent('langchange', { detail: code }));
}

export function t(key, params = {}) {
  const text = dictionaries[lang]?.[key] ?? dictionaries.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => params[name] ?? match);
}

// Applies translations to elements with:
// - data-i18n (sets textContent)
// - data-i18n-html (sets innerHTML)
// - data-i18n-placeholder (sets placeholder)
// - data-i18n-aria-label (sets aria-label)
export function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  root.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
  });
}

initI18n();
