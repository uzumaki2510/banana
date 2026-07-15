if (!customElements.get('hero-slider')) {
  class HeroSlider extends HTMLElement {
    constructor() {
      super();
      this.track = this.querySelector('.hero-slider__track');
      this.slides = Array.from(this.querySelectorAll('.hero-slider__slide'));
      if (this.slides.length <= 1) return;

      this.prevBtn = this.querySelector('.hero-slider__btn--prev');
      this.nextBtn = this.querySelector('.hero-slider__btn--next');
      this.dots = Array.from(this.querySelectorAll('.hero-slider__dot, .hero-slider__number'));
      this.currentEl = this.querySelector('.hero-slider__current');

      this.currentIndex = 0;
      this.autoplay = this.dataset.autoplay === 'true';
      this.speed = parseInt(this.dataset.speed) || 5000;
      this.transition = this.dataset.transition || 'slide';
      
      this.autoplayTimer = null;
      this.touchStartX = 0;
      this.touchEndX = 0;

      this.bindEvents();
      this.updateUI();
      if (this.autoplay) this.startAutoplay();
    }

    bindEvents() {
      if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.navigate(-1));
      if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.navigate(1));

      this.dots.forEach((dot, index) => {
        dot.addEventListener('click', () => this.goTo(index));
      });

      // Pause autoplay on hover
      this.addEventListener('mouseenter', () => this.stopAutoplay());
      this.addEventListener('mouseleave', () => {
        if (this.autoplay) this.startAutoplay();
      });

      // Swipe support
      this.addEventListener('touchstart', (e) => {
        this.touchStartX = e.changedTouches[0].screenX;
      }, {passive: true});

      this.addEventListener('touchend', (e) => {
        this.touchEndX = e.changedTouches[0].screenX;
        this.handleSwipe();
      }, {passive: true});

      // Handle Theme Editor block selection
      if (Shopify.designMode) {
        this.addEventListener('shopify:block:select', (event) => {
          const slide = event.target;
          const index = this.slides.indexOf(slide);
          if (index !== -1) {
            this.stopAutoplay();
            this.goTo(index);
          }
        });
      }
    }

    navigate(direction) {
      let nextIndex = this.currentIndex + direction;
      if (nextIndex < 0) nextIndex = this.slides.length - 1;
      if (nextIndex >= this.slides.length) nextIndex = 0;
      this.goTo(nextIndex);
    }

    goTo(index) {
      this.pauseVideos(this.slides[this.currentIndex]);
      this.currentIndex = index;
      this.updateUI();
      this.playVideos(this.slides[this.currentIndex]);
      
      if (this.autoplay) {
        this.stopAutoplay();
        this.startAutoplay();
      }
    }

    updateUI() {
      // Transition logic
      if (this.transition === 'slide') {
        this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
      } else {
        this.slides.forEach((slide, idx) => {
          slide.classList.toggle('is-active', idx === this.currentIndex);
        });
      }

      // Update Pagination
      this.dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === this.currentIndex);
        dot.setAttribute('aria-current', idx === this.currentIndex ? 'true' : 'false');
      });

      if (this.currentEl) {
        this.currentEl.textContent = this.currentIndex + 1;
      }
    }

    startAutoplay() {
      this.autoplayTimer = setInterval(() => this.navigate(1), this.speed);
    }

    stopAutoplay() {
      clearInterval(this.autoplayTimer);
    }

    handleSwipe() {
      const threshold = 50;
      if (this.touchEndX < this.touchStartX - threshold) {
        this.navigate(1);
      }
      if (this.touchEndX > this.touchStartX + threshold) {
        this.navigate(-1);
      }
    }

    pauseVideos(slide) {
      if (!slide) return;
      const videos = slide.querySelectorAll('video');
      videos.forEach(vid => vid.pause());
    }

    playVideos(slide) {
      if (!slide) return;
      const videos = slide.querySelectorAll('video');
      videos.forEach(vid => {
        if (vid.autoplay) {
          vid.play().catch(() => {});
        }
      });
    }

    disconnectedCallback() {
      this.stopAutoplay();
    }
  }

  customElements.define('hero-slider', HeroSlider);
}
