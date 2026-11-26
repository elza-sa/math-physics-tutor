import { applyTranslations } from '../i18n.js';

class AppFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="app-footer">
        <div class="container footer__inner">
          <p class="text-sm text-muted">
            &copy; ${new Date().getFullYear()} <span data-i18n="footer.attribution">Math-Physics Tutor · Skola 2030 STEM Learning Platform</span>
          </p>
          <div class="cluster text-sm text-muted">
            <span>Skola 2030 / STEM</span>
            <span>·</span>
            <a href="formulas.html" data-i18n="nav.formulas">Formulas</a>
            <span>·</span>
            <a href="docs/software_requirement_design_document.md" target="_blank" rel="noopener" data-i18n="footer.docs">Documentation</a>
          </div>
        </div>
      </footer>`;
    applyTranslations(this);
  }
}

customElements.define('app-footer', AppFooter);

