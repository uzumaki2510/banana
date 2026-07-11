/**
 * Localization handler.
 * Manages country and language selector form submissions.
 * Complementary to Dawn's localization-form.js.
 */

class LocalizationSelector extends HTMLElement {
  constructor() {
    super();
    this.elements = {
      input: this.querySelector('input[name="locale_code"], input[name="country_code"]'),
      button: this.querySelector('button'),
      panel: this.querySelector('.disclosure__list-wrapper'),
    };

    this.querySelectorAll('a').forEach((item) =>
      item.addEventListener('click', this.onItemClick.bind(this))
    );
  }

  onItemClick(event) {
    event.preventDefault();
    const form = this.querySelector('form');
    const input = form.querySelector('input[name="locale_code"], input[name="country_code"]');
    input.value = event.currentTarget.dataset.value;
    if (form) form.submit();
  }
}

customElements.define('localization-selector', LocalizationSelector);
