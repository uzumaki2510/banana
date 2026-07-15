class CustomerAddresses {
  constructor() {
    this.elements = this._getElements();
    if (Object.keys(this.elements).length === 0) return;
    this._setupCountries();
    this._setupEventListeners();
  }
  _getElements() {
    const container = document.querySelector('[data-customer-addresses]');
    return container ? { container, panels: container.querySelectorAll('form'), toggleButtons: container.querySelectorAll('button[aria-expanded]') } : {};
  }
  _setupCountries() {
    if (Shopify && Shopify.CountryProvinceSelector) {
      new Shopify.CountryProvinceSelector('AddressCountryNew', 'AddressProvinceNew', { hideElement: 'AddressProvinceContainerNew' });
      this.elements.container.querySelectorAll('[data-address-country-select]').forEach((select) => {
        const formId = select.dataset.formId;
        new Shopify.CountryProvinceSelector(`AddressCountry_${formId}`, `AddressProvince_${formId}`, { hideElement: `AddressProvinceContainer_${formId}` });
      });
    }
  }
  _setupEventListeners() {
    this.elements.toggleButtons.forEach((button) => {
      button.addEventListener('click', (e) => {
        const expanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', !expanded);
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        panel.style.display = expanded ? 'none' : 'block';
      });
    });
  }
}
window.onload = () => { if (typeof CustomerAddresses !== 'undefined') new CustomerAddresses(); }
