/* Collapsible Content Accordion */
if (!customElements.get('collapsible-content')) {
  class CollapsibleContent extends HTMLElement {
    constructor() {
      super();
    }

    connectedCallback() {
      this.querySelectorAll('details').forEach((detail) => {
        detail.querySelector('summary')?.addEventListener('click', (e) => {
          if (this.dataset.singleOpen === 'true') {
            this.querySelectorAll('details[open]').forEach((openDetail) => {
              if (openDetail !== detail) openDetail.removeAttribute('open');
            });
          }
        });
      });
    }
  }
  customElements.define('collapsible-content', CollapsibleContent);
}
