if (!customElements.get('tabbed-collection')) {
  class TabbedCollection extends HTMLElement {
    constructor() {
      super();
      this.tabs = this.querySelectorAll('[role="tab"]');
      this.panels = this.querySelectorAll('[role="tabpanel"]');

      this.addEventListener('click', this.onTabClick.bind(this));
    }

    onTabClick(event) {
      const tab = event.target.closest('[role="tab"]');
      if (!tab) return;

      const index = parseInt(tab.dataset.tabIndex, 10);
      this.setActiveTab(index);
    }

    setActiveTab(index) {
      this.tabs.forEach((t) => {
        t.classList.remove('tabbed-collection__tab--active');
        t.setAttribute('aria-selected', 'false');
      });

      this.panels.forEach((p) => {
        p.classList.remove('tabbed-collection__panel--active');
        p.hidden = true;
      });

      if (this.tabs[index] && this.panels[index]) {
        this.tabs[index].classList.add('tabbed-collection__tab--active');
        this.tabs[index].setAttribute('aria-selected', 'true');
        this.panels[index].classList.add('tabbed-collection__panel--active');
        this.panels[index].hidden = false;
      }
    }
  }
  customElements.define('tabbed-collection', TabbedCollection);
}
