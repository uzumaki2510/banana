
class ProductGallery extends HTMLElement {
  constructor() {
    super();
    this.mediaElements = this.querySelectorAll('.product-media');
    this.thumbnails = this.querySelectorAll('.thumbnail');
    this.slider = this.querySelector('.product__media-list');
    
    this.setupListeners();
  }

  setupListeners() {
    if (this.thumbnails) {
      this.thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', (e) => {
          e.preventDefault();
          this.setActiveMedia(thumbnail.dataset.target);
        });
      });
    }
    
    // Listen for variant changes emitted globally
    document.addEventListener('variant:changed', (e) => {
      if (e.detail.variant && e.detail.variant.featured_media) {
        this.setActiveMedia(e.detail.variant.featured_media.id);
      }
    });
  }

  setActiveMedia(mediaId) {
    // Desktop: Scroll to media
    const targetMedia = this.querySelector(`[data-media-id="${mediaId}"]`);
    if (targetMedia) {
      targetMedia.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // Update thumbnails
    if (this.thumbnails) {
      this.thumbnails.forEach(thumbnail => {
        thumbnail.setAttribute('aria-current', thumbnail.dataset.target == mediaId ? 'true' : 'false');
      });
    }
  }
}
customElements.define('product-gallery', ProductGallery);
