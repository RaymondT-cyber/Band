import { PrideOfCasaGrande } from './app/PrideOfCasaGrande';
import { MusicParticles } from './components/MusicParticles';
import { Navigation } from './components/Navigation';
import { ScrollAnimations } from './components/ScrollAnimations';
import { ModalManager } from './components/ModalManager';
import { SearchManager } from './components/SearchManager';
import { BackToTop } from './components/BackToTop';
import { ThemeManager } from './components/ThemeManager';
import { EasterEggs } from './utils/EasterEggs';
import { PerformanceMonitor } from './utils/PerformanceMonitor';

declare global {
  interface Window {
    PrideOfCasaGrande: typeof PrideOfCasaGrande;
    app: PrideOfCasaGrande;
  }
}

class Application {
  private app: PrideOfCasaGrande;
  private components: any[] = [];

  constructor() {
    this.app = new PrideOfCasaGrande();
    this.initializeComponents();
    this.setupGlobalErrorHandling();
  }

  private initializeComponents(): void {
    // Initialize core components
    this.components.push(new MusicParticles());
    this.components.push(new Navigation());
    this.components.push(new ScrollAnimations());
    this.components.push(new ModalManager());
    this.components.push(new SearchManager());
    this.components.push(new BackToTop());
    this.components.push(new ThemeManager());
    this.components.push(new EasterEggs());
    this.components.push(new PerformanceMonitor());
  }

  private setupGlobalErrorHandling(): void {
    window.addEventListener('error', (event) => {
      console.error('Global error:', event.error);
      // In production, send to error tracking service
    });

    window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled promise rejection:', event.reason);
      event.preventDefault();
    });
  }

  public start(): void {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.app.init();
        this.components.forEach(component => {
          if (component.init) component.init();
        });
      });
    } else {
      this.app.init();
      this.components.forEach(component => {
        if (component.init) component.init();
      });
    }
  }
}

// Initialize the application
const application = new Application();
application.start();

// Export for global access
window.PrideOfCasaGrande = PrideOfCasaGrande;
window.app = application['app'] as PrideOfCasaGrande;