export class ThemeManager {
  private currentTheme: 'light' | 'dark' = 'light';
  private toggleButton: HTMLElement | null = null;

  public init(): void {
    this.loadTheme();
    this.createToggleButton();
    this.setupEventListeners();
    this.applyTheme();
  }

  private loadTheme(): void {
    const saved = localStorage.getItem('pride-theme');
    if (saved) {
      this.currentTheme = saved as 'light' | 'dark';
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.currentTheme = prefersDark ? 'dark' : 'light';
    }
  }

  private createToggleButton(): void {
    this.toggleButton = document.createElement('button');
    this.toggleButton.id = 'theme-toggle';
    this.toggleButton.className = 'fixed top-20 right-8 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg z-30 flex items-center justify-center transition-all duration-300 hover:scale-110';
    this.toggleButton.setAttribute('aria-label', 'Toggle theme');
    this.toggleButton.innerHTML = this.getThemeIcon();
    
    document.body.appendChild(this.toggleButton);
  }

  private setupEventListeners(): void {
    if (!this.toggleButton) return;

    this.toggleButton.addEventListener('click', () => {
      this.toggleTheme();
    });

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('pride-theme')) {
        this.currentTheme = e.matches ? 'dark' : 'light';
        this.applyTheme();
      }
    });
  }

  private toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('pride-theme', this.currentTheme);
    this.applyTheme();
    
    // Animate toggle
    if (typeof anime !== 'undefined' && this.toggleButton) {
      anime({
        targets: this.toggleButton,
        rotate: '360deg',
        duration: 500,
        easing: 'easeInOutQuad'
      });
    }
  }

  private applyTheme(): void {
    document.documentElement.setAttribute('data-theme', this.currentTheme);
    
    if (this.toggleButton) {
      this.toggleButton.innerHTML = this.getThemeIcon();
    }

    // Emit theme change event
    document.dispatchEvent(new CustomEvent('theme:changed', {
      detail: { theme: this.currentTheme }
    }));
  }

  private getThemeIcon(): string {
    return this.currentTheme === 'light' 
      ? '<i class="fas fa-moon text-blue-900"></i>'
      : '<i class="fas fa-sun text-yellow-500"></i>';
  }

  public getCurrentTheme(): 'light' | 'dark' {
    return this.currentTheme;
  }

  public destroy(): void {
    if (this.toggleButton) {
      this.toggleButton.remove();
    }
  }
}