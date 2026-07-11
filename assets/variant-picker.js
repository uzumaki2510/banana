class VariantSelects extends HTMLElement {
  constructor() {
    super();
    this.addEventListener('change', this.onVariantChange);
  }

  onVariantChange() {
    this.updateOptions();
    this.updateMasterId();
    this.updateVariantStatuses();

    if (!this.currentVariant) {
      this.setUnavailable();
    } else {
      this.updateMedia();
      this.updateURL();
      this.updateVariantInput();
      this.renderProductInfo();
      this.updateSelectedOptionValues();
    }
  }

  updateOptions() {
    this.options = [];
    const optionElements = Array.from(this.querySelectorAll('.product-option'));
    optionElements.forEach((element) => {
      const position = element.dataset.optionPosition;
      const select = element.querySelector('select');
      const radio = element.querySelector('input[type="radio"]:checked');
      if (select) {
        this.options[position - 1] = select.value;
      } else if (radio) {
        this.options[position - 1] = radio.value;
      }
    });
  }

  updateMasterId() {
    this.currentVariant = this.getVariantData().find((variant) => {
      return !variant.options.map((option, index) => {
        return this.options[index] === option;
      }).includes(false);
    });
  }

  updateSelectedOptionValues() {
    const selectedValues = this.querySelectorAll('.product-option__selected-value');
    selectedValues.forEach((element) => {
      const position = element.dataset.selectedOptionValue;
      element.textContent = this.options[position - 1];
    });
  }

  updateMedia() {
    if (!this.currentVariant || !this.currentVariant.featured_media) return;
    document.dispatchEvent(new CustomEvent('variant:changed', { detail: { variant: this.currentVariant } }));
  }

  updateURL() {
    if (!this.currentVariant || this.dataset.updateUrl === 'false') return;
    window.history.replaceState({ }, '', `${this.dataset.productUrl}?variant=${this.currentVariant.id}`);
  }

  updateVariantInput() {
    const inputs = document.querySelectorAll('[data-variant-id-input]');
    inputs.forEach((input) => {
      const form = input.closest('form');
      if (form && form.id === `product-form-${this.dataset.section}`) {
        input.value = this.currentVariant.id;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  }

  updateVariantStatuses() {
    const inputs = this.querySelectorAll('input[type="radio"], option');
    inputs.forEach((input) => {
      const isRadio = input.tagName === 'INPUT';
      const position = isRadio ? input.dataset.optionPosition : input.parentElement.dataset.optionPosition;
      const value = input.value;
      const optionIndex = parseInt(position, 10) - 1;
      
      const testOptions = [...this.options];
      testOptions[optionIndex] = value;
      
      const matchingVariant = this.getVariantData().find((variant) => {
        return testOptions.every((opt, idx) => {
          return opt === variant.options[idx];
        });
      });
      
      const label = isRadio ? this.querySelector(`label[for="${input.id}"]`) : null;
      
      if (!matchingVariant) {
        if (isRadio) {
          label.classList.add('is-unavailable');
          label.classList.remove('is-sold-out');
          label.setAttribute('aria-disabled', 'true');
        } else {
          input.disabled = true;
        }
      } else if (!matchingVariant.available) {
        if (isRadio) {
          label.classList.add('is-sold-out');
          label.classList.remove('is-unavailable');
          label.setAttribute('aria-disabled', 'true');
        } else {
          input.disabled = false;
        }
      } else {
        if (isRadio) {
          label.classList.remove('is-unavailable', 'is-sold-out');
          label.removeAttribute('aria-disabled');
        } else {
          input.disabled = false;
        }
      }
    });
  }

  renderProductInfo() {
    const url = `${this.dataset.productUrl}?variant=${this.currentVariant.id}&section_id=${this.dataset.section}`;

    this.toggleAddButton(true, '', true);

    fetch(url)
      .then((response) => response.text())
      .then((responseText) => {
        const html = new DOMParser().parseFromString(responseText, 'text/html');
        
        const elementsToUpdate = [
          `#price-${this.dataset.section}`,
          `.product__inventory`,
          `.product__sku`,
          `[data-add-to-cart-text]`
        ];

        elementsToUpdate.forEach((selector) => {
          const destination = document.querySelector(selector);
          const source = html.querySelector(selector);
          if (source && destination) {
            destination.innerHTML = source.innerHTML;
          }
        });
        
        this.toggleAddButton(!this.currentVariant.available, this.currentVariant.available ? 'Add to cart' : 'Sold out', false);
      });
  }

  toggleAddButton(disable = true, text, modifyClass = true) {
    const productForm = document.getElementById(`product-form-${this.dataset.section}`);
    if (!productForm) return;
    const addButton = productForm.querySelector('[name="add"]');
    const addButtonText = productForm.querySelector('[data-add-to-cart-text]');

    if (!addButton) return;

    if (disable) {
      addButton.setAttribute('disabled', 'disabled');
      if (text && addButtonText) addButtonText.textContent = text;
    } else {
      addButton.removeAttribute('disabled');
      if (text && addButtonText) addButtonText.textContent = text;
    }
  }

  setUnavailable() {
    const productForm = document.getElementById(`product-form-${this.dataset.section}`);
    if (!productForm) return;
    const addButton = productForm.querySelector('[name="add"]');
    const addButtonText = productForm.querySelector('[data-add-to-cart-text]');
    if (!addButton) return;
    
    if (addButtonText) addButtonText.textContent = 'Unavailable';
    addButton.setAttribute('disabled', 'disabled');
  }

  getVariantData() {
    this.variantData = this.variantData || JSON.parse(this.querySelector('[type="application/json"][data-product-variants]').textContent);
    return this.variantData;
  }
}

if (!customElements.get('variant-selects')) {
  customElements.define('variant-selects', VariantSelects);
}
