
class ProductDrawer extends HTMLElement {
  constructor() {
    super();
    this.openButton = document.querySelector(`[data-drawer-trigger="${this.id}"]`);
    this.closeButton = this.querySelector('.drawer__close');
    this.overlay = this.querySelector('.drawer__overlay');
    this.content = this.querySelector('.drawer__content');
    
    if(this.openButton) this.openButton.addEventListener('click', this.open.bind(this));
    if(this.closeButton) this.closeButton.addEventListener('click', this.close.bind(this));
    if(this.overlay) this.overlay.addEventListener('click', this.close.bind(this));
    
    document.addEventListener('keyup', (e) => {
      if (e.code.toUpperCase() === 'ESCAPE') this.close();
    });
  }
  open() {
    this.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  close() {
    this.classList.remove('is-open');
    document.body.style.overflow = 'auto';
  }
}
customElements.define('product-drawer', ProductDrawer);

class SizeChartModal extends ProductDrawer {
  constructor() {
    super();
    this.openButton = document.querySelector(`[data-modal-trigger="${this.id}"]`);
    if(this.openButton) {
      // Rebind to new trigger
      this.openButton.addEventListener('click', (e) => {
        e.preventDefault();
        this.open();
      });
    }
  }
}
customElements.define('size-chart-modal', SizeChartModal);
