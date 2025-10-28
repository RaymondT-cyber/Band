import { EventEmitter } from '../utils/EventEmitter';

export interface AppConfig {
  particlesEnabled: boolean;
  animationsEnabled: boolean;
  soundEnabled: boolean;
  theme: 'light' | 'dark' | 'auto';
}

export class PrideOfCasaGrande extends EventEmitter {
  public readonly version = '2.0.0';
  public readonly config: AppConfig;
  public readonly currentPage: string;

  constructor() {
    super();
    this.currentPage = this.getCurrentPage();
    this.config = this.loadConfig();
  }

  public init(): void {
    this.setupGlobalEventListeners();
    this.initializeRealTimeUpdates();
    this.fixNavigation();
    this.trackPerformance();
    
    this.emit('app:initialized', { version: this.version, page: this.currentPage });
  }

  private getCurrentPage(): string {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';
    return page === '' ? 'index.html' : page;
  }

  private loadConfig(): AppConfig {
    const saved = localStorage.getItem('pride-config');
    const defaultConfig: AppConfig = {
      particlesEnabled: true,
      animationsEnabled: true,
      soundEnabled: false,
      theme: 'light'
    };

    return saved ? { ...defaultConfig, ...JSON.parse(saved) } : defaultConfig;
  }

  public saveConfig(): void {
    localStorage.setItem('pride-config', JSON.stringify(this.config));
  }

  private setupGlobalEventListeners(): void {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e: Event) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href')!);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        this.emit('keyboard:escape', e);
      }
      
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        this.emit('search:toggle', e);
      }
    });

    // Handle button clicks globally
    document.addEventListener('click', (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const button = target.closest('.btn-gold');
      
      if (button && !button.classList.contains('loading')) {
        this.handleButtonClick(button, e);
      }
    });
  }

  private handleButtonClick(button: Element, _event: Event): void {
    const text = button.textContent?.trim() || '';
    
    if (text.includes('Upcoming Shows') || text.includes('View Schedule')) {
      window.location.href = 'concert.html';
    } else if (text.includes('Gallery') || text.includes('Photos & Videos')) {
      window.location.href = 'gallery.html';
    } else if (text.includes('Follow Us') || text.includes('Connect')) {
      window.open('https://www.instagram.com/pride_of_casagrande/', '_blank');
    } else if (text.includes('Achievements') || text.includes('Trophy')) {
      window.location.href = 'awards.html';
    } else {
      this.showComingSoonModal('Feature', 'This feature is coming soon!');
    }
  }

  private fixNavigation(): void {
    // Remove target="_blank" from navigation links
    document.querySelectorAll('nav a, .nav-link').forEach(link => {
      link.removeAttribute('target');
    });
  }

  private initializeRealTimeUpdates(): void {
    // Update live ticker every 30 seconds
    setInterval(() => this.updateLiveTicker(), 30000);
    
    // Update clock every second
    setInterval(() => this.updateClock(), 1000);
  }

  private updateLiveTicker(): void {
    const ticker = document.querySelector('.marquee-text');
    if (ticker && this.config.animationsEnabled) {
      // Animate ticker text shadow
      this.animateElement(ticker, {
        textShadow: ['0 0 5px #ffc72c', '0 0 20px #ffc72c', '0 0 5px #ffc72c'],
        duration: 1000,
        easing: 'easeInOutQuad'
      });
    }
  }

  private updateClock(): void {
    const clocks = document.querySelectorAll('.live-clock');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    clocks.forEach(clock => {
      clock.textContent = time;
      clock.setAttribute('style', 'color: var(--bright-gold)');
    });
  }

  private trackPerformance(): void {
    window.addEventListener('load', () => {
      const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
      console.log(`Page load time: ${loadTime}ms`);
      this.emit('performance:pageload', { loadTime });
    });
  }

  public showComingSoonModal(title: string, message: string): void {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
      <div class="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
        <div class="text-4xl mb-4">🎵</div>
        <h3 class="text-2xl font-bold text-blue-900 mb-4">${title}</h3>
        <p class="text-gray-700 mb-6">${message}</p>
        <button class="btn-gold px-6 py-3 rounded-lg" onclick="this.closest('.fixed').remove()">
          Close
        </button>
      </div>
    `;
    document.body.appendChild(modal);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (modal.parentNode) {
        modal.remove();
      }
    }, 5000);
  }

  private animateElement(element: Element, options: any): void {
    // This would use anime.js in the actual implementation
    // For now, we'll use a simple CSS animation fallback
    if (typeof anime !== 'undefined') {
      anime({ targets: element, ...options });
    }
  }

  public formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }).format(date);
  }

  public animateNumber(element: HTMLElement, start: number, end: number, duration: number = 2000): void {
    const obj = { value: start };
    
    if (typeof anime !== 'undefined') {
      anime({
        targets: obj,
        value: end,
        duration,
        easing: 'easeOutQuad',
        update: () => {
          element.textContent = Math.round(obj.value).toString();
        }
      });
    } else {
      // Fallback for when anime.js is not loaded
      element.textContent = end.toString();
    }
  }
}