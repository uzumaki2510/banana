if (!customElements.get('quick-add-modal-opener')) {
  customElements.define('quick-add-modal-opener', class QuickAddModalOpener extends HTMLElement {
    constructor() {
      super();
      const button = this.querySelector('button');
      if (!button) return;
      
      button.addEventListener('click', () => {
        const modalId = this.dataset.modal;
        const modal = document.querySelector(modalId);
        if (modal) modal.show(button);
      });
    }
  });
}

if (!customElements.get('quick-add-modal')) {
  customElements.define('quick-add-modal', class QuickAddModal extends HTMLElement {
    constructor() {
      super();
      this.modalContent = this.querySelector('.quick-add-modal__content');
      this.closeButton = this.querySelector('.quick-add-modal__toggle');
      
      if (this.closeButton) {
        this.closeButton.addEventListener('click', () => this.hide());
      }
      
      this.addEventListener('click', (e) => {
        if (e.target === this) this.hide();
      });
      
      this.addEventListener('keyup', (e) => {
        if (e.code === 'Escape') this.hide();
      });
    }

    show(opener) {
      this.openedBy = opener;
      this.setAttribute('open', '');
      document.body.classList.add('overflow-hidden');
      
      // Trap focus
      const focusableElements = this.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusableElements.length) focusableElements[0].focus();
    }

    hide() {
      this.removeAttribute('open');
      document.body.classList.remove('overflow-hidden');
      if (this.openedBy) this.openedBy.focus();
    }
  });
}
