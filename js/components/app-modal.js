import { t, applyTranslations } from '../i18n.js';
import { renderIcons } from '../icons.js';

class AppModal extends HTMLElement {
  connectedCallback() {
    this.headingKey = this.getAttribute('heading-key') || '';
    this.render();
  }

  render() {
    const content = this.innerHTML;
    const title = this.headingKey ? t(this.headingKey) : '';
    this.innerHTML = `
      <div class="modal-backdrop" hidden>
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title-${this.id || 'dialog'}">
          <div class="modal__header">
            <h2 class="modal__title" id="modal-title-${this.id || 'dialog'}">${title}</h2>
            <button type="button" class="btn btn--ghost btn--icon" data-action="close" data-i18n-aria-label="common.close">
              <span data-icon="x"></span>
            </button>
          </div>
          <div class="modal__body">${content}</div>
        </div>
      </div>`;

    renderIcons(this);
    applyTranslations(this);
    this.bind();
  }

  bind() {
    const backdrop = this.querySelector('.modal-backdrop');
    this.querySelector('[data-action="close"]').addEventListener('click', () => this.close());
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) this.close();
    });
    this.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !backdrop.hidden) this.close();
    });
  }

  open() {
    const backdrop = this.querySelector('.modal-backdrop');
    if (!backdrop) return;
    backdrop.hidden = false;
    const focusable = this.querySelector('button, input, [tabindex="0"]');
    focusable?.focus();
  }

  close() {
    const backdrop = this.querySelector('.modal-backdrop');
    if (backdrop) backdrop.hidden = true;
  }
}

customElements.define('app-modal', AppModal);

