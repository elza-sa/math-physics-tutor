import { t, applyTranslations } from '../i18n.js';
import { renderIcons } from '../icons.js';
import { api } from '../api.js';
import { showAlert, hideAlert, errorMessage } from '../utils.js';

class PaymentModal extends HTMLElement {
  connectedCallback() {
    this.render();
    document.addEventListener('langchange', () => {
      const wasOpen = !this.querySelector('.modal-backdrop')?.hidden;
      this.render();
      if (wasOpen) this.open();
    });
  }

  render() {
    this.innerHTML = `
      <div class="modal-backdrop" hidden>
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="payment-modal-title">
          <div class="modal__header">
            <h2 class="modal__title" id="payment-modal-title" data-i18n="payment.modalTitle">Pro Monthly Subscription Checkout</h2>
            <button type="button" class="btn btn--ghost btn--icon" data-action="close" data-i18n-aria-label="common.close">
              <span data-icon="x"></span>
            </button>
          </div>
          <div class="modal__body stack">
            <div class="payment-summary stack-sm">
              <div class="cluster" style="justify-content: space-between; align-items: center;">
                <strong data-i18n="payment.planName">Math-Physics Tutor Pro (Monthly)</strong>
                <span class="badge badge--success" data-i18n="payment.price">€5.00 / month</span>
              </div>
              <ul class="payment-benefits">
                <li data-i18n="payment.benefit1">Unlimited AI Tutor questions (removes 15-question free limit)</li>
                <li data-i18n="payment.benefit2">Full Mathematics & Physics Formula Sheet with explanations</li>
                <li data-i18n="payment.benefit3">Instant simulated activation for 30 days</li>
              </ul>
            </div>

            <form id="payment-checkout-form" class="stack" novalidate>
              <div class="field">
                <label class="field__label" for="pay-holder" data-i18n="payment.cardHolder">Cardholder Name</label>
                <input id="pay-holder" class="input" type="text" autocomplete="cc-name" required placeholder="Alex Novak">
              </div>

              <div class="field">
                <div class="cluster" style="justify-content: space-between; align-items: center;">
                  <label class="field__label" for="pay-card" data-i18n="payment.cardNumber">Card Number</label>
                  <button type="button" class="btn btn--sm btn--ghost" id="pay-fill-demo" data-i18n="payment.fillDemo">Fill Test Card</button>
                </div>
                <input id="pay-card" class="input" type="text" inputmode="numeric" maxlength="19" autocomplete="cc-number" required placeholder="4242 4242 4242 4242">
              </div>

              <div class="field-row">
                <div class="field">
                  <label class="field__label" for="pay-expiry" data-i18n="payment.expiry">Expiry (MM/YY)</label>
                  <input id="pay-expiry" class="input" type="text" inputmode="numeric" maxlength="5" autocomplete="cc-exp" required placeholder="12/28">
                </div>
                <div class="field">
                  <label class="field__label" for="pay-cvv" data-i18n="payment.cvv">CVC / CVV</label>
                  <input id="pay-cvv" class="input" type="password" inputmode="numeric" maxlength="4" autocomplete="cc-csc" required placeholder="424">
                </div>
              </div>

              <div id="payment-error" role="alert" hidden></div>
              <div id="payment-success" role="status" hidden></div>

              <button type="submit" id="payment-submit-btn" class="btn btn--lg">
                <span data-icon="card"></span><span data-i18n="payment.payBtn">Pay €5.00 / month</span>
              </button>
            </form>
          </div>
        </div>
      </div>`;

    renderIcons(this);
    applyTranslations(this);
    this.bind();
  }

  bind() {
    const backdrop = this.querySelector('.modal-backdrop');
    const form = this.querySelector('#payment-checkout-form');
    const cardInput = this.querySelector('#pay-card');
    const expiryInput = this.querySelector('#pay-expiry');
    const errorEl = this.querySelector('#payment-error');
    const successEl = this.querySelector('#payment-success');
    const submitBtn = this.querySelector('#payment-submit-btn');

    this.querySelector('[data-action="close"]').addEventListener('click', () => this.close());
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) this.close();
    });
    this.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !backdrop.hidden) this.close();
    });

    cardInput.addEventListener('input', () => {
      const digits = cardInput.value.replace(/\D/g, '').slice(0, 16);
      cardInput.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    });

    expiryInput.addEventListener('input', () => {
      const digits = expiryInput.value.replace(/\D/g, '').slice(0, 4);
      expiryInput.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    });

    this.querySelector('#pay-fill-demo').addEventListener('click', () => {
      this.querySelector('#pay-holder').value = 'Alex Novak';
      cardInput.value = '4242 4242 4242 4242';
      expiryInput.value = '12/28';
      this.querySelector('#pay-cvv').value = '424';
      hideAlert(errorEl);
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      hideAlert(errorEl);
      hideAlert(successEl);

      const cardHolder = this.querySelector('#pay-holder').value.trim();
      const cardNumber = cardInput.value.replace(/\s+/g, '');
      const expiry = expiryInput.value.trim();
      const cvv = this.querySelector('#pay-cvv').value.trim();

      if (cardHolder.length < 2) {
        return showAlert(errorEl, 'danger', t('payment.invalidHolder'));
      }
      if (!/^\d{16}$/.test(cardNumber)) {
        return showAlert(errorEl, 'danger', t('payment.invalidCard'));
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
        return showAlert(errorEl, 'danger', t('payment.invalidExpiry'));
      }
      if (!/^\d{3,4}$/.test(cvv)) {
        return showAlert(errorEl, 'danger', t('payment.invalidCvv'));
      }

      submitBtn.disabled = true;
      try {
        const res = await api.subscribePro({ cardHolder, cardNumber, expiry, cvv });
        showAlert(successEl, 'success', t('payment.successMsg'));
        document.dispatchEvent(new CustomEvent('subscriptionchange', { detail: res.subscription }));
        setTimeout(() => {
          this.close();
          hideAlert(successEl);
        }, 1200);
      } catch (err) {
        showAlert(errorEl, 'danger', errorMessage(err));
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  open() {
    const backdrop = this.querySelector('.modal-backdrop');
    if (!backdrop) return;
    backdrop.hidden = false;
    this.querySelector('#pay-holder')?.focus();
  }

  close() {
    const backdrop = this.querySelector('.modal-backdrop');
    if (backdrop) backdrop.hidden = true;
  }
}

customElements.define('payment-modal', PaymentModal);

