
class VariantPicker extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('change', this.onVariantChange.bind(this));
    this.productForm = document.querySelector(`product-form[data-section="${this.dataset.section}"]`);
  }

  onVariantChange(event) {
    this.updateOptions();
    this.updateMasterId();
    this.updateMedia();
    this.updateURL();
    this.updateFormId();
    this.updatePrice();
    this.updateAvailability();
  }

  updateOptions() {
    this.options = Array.from(this.querySelectorAll('input[type="radio"]:checked, select'), (element) => element.value);
  }

  updateMasterId() {
    const variantData = this.getVariantData();
    this.currentVariant = variantData.find((variant) => {
      return !variant.options.map((option, index) => {
        return this.options[index] === option;
      }).includes(false);
    });
  }

  updateMedia() {
    if (!this.currentVariant || !this.currentVariant.featured_media) return;
    document.dispatchEvent(new CustomEvent('variant:changed', { detail: { variant: this.currentVariant } }));
  }

  updateURL() {
    if (!this.currentVariant || this.dataset.updateUrl === 'false') return;
    window.history.replaceState({ }, '', `${this.dataset.url}?variant=${this.currentVariant.id}`);
  }

  updateFormId() {
    if (!this.currentVariant || !this.productForm) return;
    const input = this.productForm.querySelector('input[name="id"]');
    if (input) input.value = this.currentVariant.id;
  }

  updatePrice() {
    if (!this.currentVariant) return;
    fetch(`${this.dataset.url}?variant=${this.currentVariant.id}&section_id=${this.dataset.section}`)
      .then((response) => response.text())
      .then((responseText) => {
        const html = new DOMParser().parseFromString(responseText, 'text/html');
        const priceSource = html.getElementById(`price-${this.dataset.section}`);
        const priceTarget = document.getElementById(`price-${this.dataset.section}`);
        if (priceSource && priceTarget) priceTarget.innerHTML = priceSource.innerHTML;
      });
  }

  updateAvailability() {
    if (!this.productForm) return;
    const button = this.productForm.querySelector('button[name="add"]');
    if (!button) return;

    if (!this.currentVariant) {
      button.disabled = true;
      button.textContent = 'Unavailable';
    } else if (!this.currentVariant.available) {
      button.disabled = true;
      button.textContent = 'Sold out';
    } else {
      button.disabled = false;
      button.textContent = 'Add to cart';
    }
  }

  getVariantData() {
    this.variantData = this.variantData || JSON.parse(this.querySelector('[type="application/json"]').textContent);
    return this.variantData;
  }
}
customElements.define('variant-picker', VariantPicker);
