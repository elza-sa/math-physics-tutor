import { applyTranslations } from '../i18n.js';

class AppFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="app-footer">
        <div class="container footer__inner">
          <p class="text-sm text-muted">
            &copy; ${new Date().getFullYear()} Math-Physics Tutor · Faculty of Electrical Engineering & Informatics, UPCE
          </p>
          <div class="cluster text-sm text-muted">
            <span>Skola 2030 / STEM Methodology</span>
            <span>·</span>
            <a href="docs/software_requirement_design_document.md" target="_blank" rel="noopener">Documentation</a>
          </div>
        </div>
      </footer>`;
    applyTranslations(this);
  }
}

customElements.define('app-footer', AppFooter);

