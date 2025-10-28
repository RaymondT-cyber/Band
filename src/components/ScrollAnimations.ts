export class ScrollAnimations {
  private observer: IntersectionObserver | null = null;
  private animatedElements: Set<Element> = new Set();
  private config = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    animationDelay: 100
  };

  public init(): void {
    this.setupIntersectionObserver();
    this.observeElements();
  }

  private setupIntersectionObserver(): void {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
          this.animatedElements.add(entry.target);
          this.animateElement(entry.target, index);
        }
      });
    }, {
      threshold: this.config.threshold,
      rootMargin: this.config.rootMargin
    });
  }

  private observeElements(): void {
    const selectors = [
      '.fade-in',
      '.band-card', 
      '.achievement-card',
      '.member-card',
      '.timeline-item',
      '.gallery-item',
      '.class-card',
      '.guard-card',
      '.percussion-card'
    ];

    const elements = document.querySelectorAll(selectors.join(', '));
    
    elements.forEach((element, index) => {
      // Set initial state
      (element as HTMLElement).style.opacity = '0';
      (element as HTMLElement).style.transform = 'translateY(30px)';
      
      // Add delay for staggered animation
      (element as HTMLElement).dataset.delay = (index * this.config.animationDelay).toString();
      
      this.observer?.observe(element);
    });
  }

  private animateElement(element: Element, index: number): void {
    const delay = parseInt((element as HTMLElement).dataset.delay || '0');
    
    if (typeof anime !== 'undefined') {
      anime({
        targets: element,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        easing: 'easeOutQuad',
        delay: delay,
        complete: () => {
          this.onAnimationComplete(element);
        }
      });
    } else {
      // Fallback CSS animation
      setTimeout(() => {
        (element as HTMLElement).style.transition = 'all 0.8s ease-out';
        (element as HTMLElement).style.opacity = '1';
        (element as HTMLElement).style.transform = 'translateY(0)';
        this.onAnimationComplete(element);
      }, delay);
    }
  }

  private onAnimationComplete(element: Element): void {
    // Add animation complete class
    element.classList.add('animated');
    
    // Trigger custom event
    element.dispatchEvent(new CustomEvent('animation:complete', {
      detail: { element }
    }));
  }

  public refresh(): void {
    this.animatedElements.clear();
    this.observeElements();
  }

  public pause(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  public resume(): void {
    this.setupIntersectionObserver();
    this.observeElements();
  }

  public destroy(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    
    this.animatedElements.clear();
    
    // Reset animated elements
    document.querySelectorAll('.animated').forEach(element => {
      element.classList.remove('animated');
      (element as HTMLElement).style.opacity = '';
      (element as HTMLElement).style.transform = '';
      (element as HTMLElement).style.transition = '';
    });
  }

  // Utility method to animate a specific element
  public animateElement(element: Element, options: any = {}): void {
    const defaultOptions = {
      opacity: [0, 1],
      translateY: [30, 0],
      duration: 800,
      easing: 'easeOutQuad'
    };

    const animationOptions = { ...defaultOptions, ...options };
    
    if (typeof anime !== 'undefined') {
      anime({
        targets: element,
        ...animationOptions
      });
    } else {
      // Fallback CSS animation
      (element as HTMLElement).style.transition = `all ${animationOptions.duration}ms ease-out`;
      (element as HTMLElement).style.opacity = '1';
      (element as HTMLElement).style.transform = 'translateY(0)';
    }
  }

  // Method to add parallax effect
  public addParallax(selector: string, speed: number = 0.5): void {
    const elements = document.querySelectorAll(selector);
    
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      
      elements.forEach(element => {
        const rate = scrolled * -speed;
        (element as HTMLElement).style.transform = `translateY(${rate}px)`;
      });
    });
  }

  // Method to add reveal animations on scroll
  public addRevealAnimation(selector: string, options: any = {}): void {
    const elements = document.querySelectorAll(selector);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          
          // Add reveal class
          element.classList.add('revealed');
          
          // Apply custom animation
          if (options.animation) {
            this.animateElement(element, options.animation);
          }
          
          observer.unobserve(element);
        }
      });
    }, {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px'
    });

    elements.forEach(element => observer.observe(element));
  }
}