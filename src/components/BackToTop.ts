export class BackToTop {
  private button: HTMLElement | null = null;
  private isVisible = false;
  private scrollThreshold = 400;

  public init(): void {
    this.createButton();
    this.setupEventListeners();
  }

  private createButton(): void {
    this.button = document.createElement('button');
    this.button.id = 'back-to-top';
    this.button.className = 'fixed bottom-8 right-8 w-12 h-12 bg-yellow-400 text-blue-900 rounded-full shadow-lg z-40 opacity-0 pointer-events-none transition-all duration-300 hover:bg-yellow-300 hover:scale-110';
    this.button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    this.button.setAttribute('aria-label', 'Back to top');
    
    document.body.appendChild(this.button);
  }

  private setupEventListeners(): void {
    if (!this.button) return;

    // Scroll listener
    window.addEventListener('scroll', () => {
      this.handleScroll();
    });

    // Click listener
    this.button.addEventListener('click', () => {
      this.scrollToTop();
    });

    // Keyboard support
    this.button.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.scrollToTop();
      }
    });
  }

  private handleScroll(): void {
    if (!this.button) return;

    const shouldShow = window.pageYOffset > this.scrollThreshold;
    
    if (shouldShow && !this.isVisible) {
      this.showButton();
    } else if (!shouldShow && this.isVisible) {
      this.hideButton();
    }
  }

  private showButton(): void {
    if (!this.button) return;

    this.isVisible = true;
    this.button.classList.remove('opacity-0', 'pointer-events-none');
    this.button.classList.add('opacity-100');

    if (typeof anime !== 'undefined') {
      anime({
        targets: this.button,
        scale: [0, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutBack'
      });
    }
  }

  private hideButton(): void {
    if (!this.button) return;

    this.isVisible = false;
    this.button.classList.add('opacity-0', 'pointer-events-none');
    this.button.classList.remove('opacity-100');
  }

  private scrollToTop(): void {
    if (typeof anime !== 'undefined') {
      anime({
        targets: document.documentElement,
        scrollTop: 0,
        duration: 800,
        easing: 'easeInOutQuad'
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

  public destroy(): void {
    if (this.button) {
      this.button.remove();
    }
  }
}