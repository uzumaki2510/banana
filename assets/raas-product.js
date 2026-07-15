class RaasProductForm {
  constructor(section) {
    this.section = section;
    this.variants = JSON.parse(section.querySelector('[data-raas-variants]').textContent);
    this.select = section.querySelector('[name="id"]');
    this.price = section.querySelector('[data-raas-price]');
    this.availability = section.querySelector('[data-raas-availability]');
    section.querySelectorAll('[data-raas-option]').forEach((input) => input.addEventListener('change', () => this.update()));
  }
  update() {
    const options = [...this.section.querySelectorAll('[data-raas-option]:checked')].map((input) => input.value);
    const variant = this.variants.find((item) => item.options.every((option, index) => option === options[index]));
    if (!variant) return;
    this.select.value = variant.id;
    this.availability.textContent = variant.available ? 'In stock' : 'Sold out';
    this.availability.style.color = variant.available ? 'var(--raas-green)' : 'var(--raas-red)';
    this.section.querySelector('[type="submit"]').disabled = !variant.available;

    const sectionElement = this.section.closest('.shopify-section');
    if (sectionElement && sectionElement.id) {
      const sectionId = sectionElement.id.replace('shopify-section-', '');
      fetch(`${window.location.pathname}?variant=${variant.id}&section_id=${sectionId}`)
        .then(response => response.text())
        .then(responseText => {
          const html = new DOMParser().parseFromString(responseText, 'text/html');
          const newPrice = html.querySelector('[data-raas-price]');
          if (newPrice && this.price) {
            this.price.innerHTML = newPrice.innerHTML;
          }
        })
        .catch(e => console.error(e));
    }
  }
}
const initRaasProductForms = (scope = document) => scope.querySelectorAll('[data-raas-product]').forEach((section) => { if (!section.raasProductForm) section.raasProductForm = new RaasProductForm(section); });
document.addEventListener('DOMContentLoaded', () => initRaasProductForms());
document.addEventListener('shopify:section:load', (event) => initRaasProductForms(event.target));
