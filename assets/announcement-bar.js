if (!customElements.get('announcement-bar')) {
  class AnnouncementBar extends HTMLElement {
    constructor() {
      super();
      this.closeButton = this.querySelector('.announcement-bar__close');
      this.isDismissible = this.dataset.dismissible === 'true';
      this.pauseOnHover = this.dataset.pauseOnHover === 'true';
      this.slideshow = this.querySelector('slideshow-component');
      this.storageKey = 'noir_district_announcement_dismissed';

      this.checkDismissedState();
      this.bindEvents();
    }

    checkDismissedState() {
      // If we're in the Theme Editor, always show it.
      if (Shopify.designMode) return;

      if (this.isDismissible && localStorage.getItem(this.storageKey) === 'true') {
        this.style.display = 'none';
      }
    }

    bindEvents() {
      if (this.closeButton) {
        this.closeButton.addEventListener('click', this.dismiss.bind(this));
      }

      if (this.pauseOnHover && this.slideshow) {
        this.addEventListener('mouseenter', () => {
          if (this.slideshow.pause) this.slideshow.pause();
        });
        this.addEventListener('mouseleave', () => {
          if (this.slideshow.play && this.slideshow.autoplayButtonIsSetToPlay) {
             this.slideshow.play();
          }
        });
      }
    }

    dismiss() {
      this.style.display = 'none';
      if (this.isDismissible) {
        try {
          localStorage.setItem(this.storageKey, 'true');
        } catch (e) {
          console.warn('LocalStorage is not available for announcement bar dismissal');
        }
      }
    }
  }

  customElements.define('announcement-bar', AnnouncementBar);
}
