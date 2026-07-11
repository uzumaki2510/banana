if (!customElements.get('size-chart-modal')) {
  customElements.define('size-chart-modal', class SizeChartModal extends HTMLElement {
    constructor() {
      super();
      this.trigger = this.querySelector('.size-chart-trigger');
      this.dialog = this.querySelector('.size-chart-modal__dialog');
      this.closeBtn = this.querySelector('.size-chart-modal__close');
      this.overlay = this.querySelector('.size-chart-modal__overlay');
      this.closeOnOverlay = this.dataset.closeOnOverlay === 'true';
      this.isOpen = false;

      this.trigger.addEventListener('click', this.open.bind(this));
      this.closeBtn.addEventListener('click', this.close.bind(this));
      
      if (this.closeOnOverlay) {
        this.overlay.addEventListener('click', this.close.bind(this));
      }

      this.addEventListener('keyup', (event) => {
        if (event.code.toUpperCase() === 'ESCAPE' && this.isOpen) this.close();
      });
      
      this.setupUnitToggle();
    }

    open() {
      this.isOpen = true;
      this.dialog.classList.add('is-open');
      this.trigger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('overflow-hidden');
      
      // Focus trapping logic
      const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
      const firstFocusableElement = this.dialog.querySelectorAll(focusableElements)[0];
      const focusableContent = this.dialog.querySelectorAll(focusableElements);
      const lastFocusableElement = focusableContent[focusableContent.length - 1];

      document.addEventListener('keydown', (e) => {
        const isTabPressed = e.key === 'Tab' || e.keyCode === 9;
        if (!isTabPressed) return;
        
        if (e.shiftKey) {
          if (document.activeElement === firstFocusableElement) {
            lastFocusableElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastFocusableElement) {
            firstFocusableElement.focus();
            e.preventDefault();
          }
        }
      });
      
      // Delay to allow CSS transition to begin
      setTimeout(() => {
        this.closeBtn.focus();
      }, 100);
    }

    close() {
      this.isOpen = false;
      this.dialog.classList.remove('is-open');
      this.trigger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('overflow-hidden');
      
      // Restore focus
      this.trigger.focus();
    }
    
    setupUnitToggle() {
      const radios = this.querySelectorAll('input[name^="unit-"]');
      if (radios.length === 0) return;
      
      const tables = this.querySelectorAll('table');
      if (tables.length === 0) return;
      
      // If a merchant puts "cm" or "in" in the table headers, this rudimentary logic 
      // can be expanded later to automatically convert math values inside <td> tags.
      radios.forEach(radio => {
        radio.addEventListener('change', (e) => {
          const unit = e.target.value;
          // Mathematical conversion logic would go here if data attributes were present.
          // For now, it serves as a UI skeleton for merchants to hook into.
        });
      });
    }
  });
}
