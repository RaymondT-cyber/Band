export class AccessibilityManager {
  private focusTraps: Map<HTMLElement, () => void> = new Map();
  private announcer: HTMLElement | null = null;

  constructor() {
    this.createLiveAnnouncer();
  }

  public init(): void {
    this.setupGlobalKeyboardNavigation();
    this.setupFocusManagement();
    this.setupReducedMotion();
    this.announcePageLoad();
  }

  private createLiveAnnouncer(): void {
    this.announcer = document.createElement('div');
    this.announcer.id = 'live-announcer';
    this.announcer.setAttribute('aria-live', 'polite');
    this.announcer.setAttribute('aria-atomic', 'true');
    this.announcer.className = 'sr-only';
    document.body.appendChild(this.announcer);
  }

  public announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
    if (!this.announcer) return;

    this.announcer.setAttribute('aria-live', priority);
    this.announcer.textContent = message;

    // Clear after announcement
    setTimeout(() => {
      this.announcer!.textContent = '';
    }, 1000);
  }

  private announcePageLoad(): void {
    const pageTitle = document.title || 'Pride of Casa Grande';
    this.announce(`Page loaded: ${pageTitle}`);
  }

  private setupGlobalKeyboardNavigation(): void {
    // Enhanced keyboard navigation
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      // Skip links
      if (e.key === 'Tab' && !e.shiftKey) {
        this.handleTabNavigation(e);
      }

      // Custom keyboard shortcuts
      if (e.altKey) {
        this.handleAltShortcuts(e);
      }

      // Focus management
      if (e.key === 'Escape') {
        this.handleEscapeKey(e);
      }
    });
  }

  private handleTabNavigation(e: KeyboardEvent): void {
    const focusableElements = this.getFocusableElements();
    const currentIndex = focusableElements.indexOf(document.activeElement as HTMLElement);
    
    if (currentIndex === focusableElements.length - 1) {
      // Wrap to first element
      e.preventDefault();
      focusableElements[0].focus();
    }
  }

  private handleAltShortcuts(e: KeyboardEvent): void {
    switch (e.key.toLowerCase()) {
      case '1':
        e.preventDefault();
        this.announce('Navigating to Home page');
        window.location.href = 'index.html';
        break;
      case '2':
        e.preventDefault();
        this.announce('Navigating to Band & Staff page');
        window.location.href = 'band-staff.html';
        break;
      case '3':
        e.preventDefault();
        this.announce('Navigating to Awards page');
        window.location.href = 'awards.html';
        break;
      case 'h':
        e.preventDefault();
        this.showHelpDialog();
        break;
      case 's':
        e.preventDefault();
        this.announce('Opening search');
        this.openSearch();
        break;
    }
  }

  private handleEscapeKey(_e: KeyboardEvent): void {
    // Close any open modals or menus
    const openModals = document.querySelectorAll('.modal:not(.hidden), .mobile-menu:not(.hidden)');
    if (openModals.length > 0) {
      this.announce('Closing modal');
      // Trigger close on the modal
      const closeBtn = openModals[0].querySelector('.modal-close, [data-close]') as HTMLElement;
      if (closeBtn) {
        closeBtn.click();
      }
    }
  }

  private setupFocusManagement(): void {
    // Trap focus in modals
    document.addEventListener('focusin', (e) => {
      const modal = (e.target as HTMLElement).closest('.modal');
      if (modal && !modal.classList.contains('hidden')) {
        this.trapFocus(modal as HTMLElement);
      }
    });

    // Restore focus after modal close
    document.addEventListener('click', (e) => {
      const closeBtn = (e.target as HTMLElement).closest('[data-close], .modal-close');
      if (closeBtn) {
        const modal = closeBtn.closest('.modal');
        if (modal) {
          this.releaseFocus(modal as HTMLElement);
        }
      }
    });
  }

  private setupReducedMotion(): void {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
      document.documentElement.classList.add('reduced-motion');
      this.announce('Reduced motion mode enabled');
    }

    prefersReducedMotion.addEventListener('change', (e) => {
      if (e.matches) {
        document.documentElement.classList.add('reduced-motion');
        this.announce('Reduced motion mode enabled');
      } else {
        document.documentElement.classList.remove('reduced-motion');
        this.announce('Reduced motion mode disabled');
      }
    });
  }

  public trapFocus(element: HTMLElement): void {
    const focusableElements = this.getFocusableElements(element);
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const trapHandler = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    element.addEventListener('keydown', trapHandler);
    this.focusTraps.set(element, () => element.removeEventListener('keydown', trapHandler));

    // Focus first element
    if (firstElement) {
      firstElement.focus();
    }
  }

  public releaseFocus(element: HTMLElement): void {
    const releaseHandler = this.focusTraps.get(element);
    if (releaseHandler) {
      releaseHandler();
      this.focusTraps.delete(element);
    }
  }

  private getFocusableElements(container: HTMLElement = document.body): HTMLElement[] {
    const selectors = [
      'a[href]',
      'button:not([disabled])',
      'textarea:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
      '[contenteditable]:not([disabled])'
    ];

    return Array.from(container.querySelectorAll<HTMLElement>(selectors.join(', ')))
      .filter(el => {
        return el.offsetWidth > 0 && 
               el.offsetHeight > 0 && 
               !el.hasAttribute('hidden') &&
               !el.closest('[hidden]') &&
               !el.closest('.sr-only');
      })
      .sort((a, b) => {
        const aTabIndex = parseInt(a.getAttribute('tabindex') || '0');
        const bTabIndex = parseInt(b.getAttribute('tabindex') || '0');
        return aTabIndex - bTabIndex;
      });
  }

  private showHelpDialog(): void {
    const helpModal = document.createElement('div');
    helpModal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    helpModal.innerHTML = `
      <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-2xl">
        <h2 class="text-2xl font-bold text-blue-900 mb-6">Keyboard Shortcuts</h2>
        <div class="space-y-3 text-sm">
          <div class="flex justify-between">
            <span>Alt + 1</span>
            <span>Go to Home</span>
          </div>
          <div class="flex justify-between">
            <span>Alt + 2</span>
            <span>Go to Band & Staff</span>
          </div>
          <div class="flex justify-between">
            <span>Alt + 3</span>
            <span>Go to Awards</span>
          </div>
          <div class="flex justify-between">
            <span>Alt + H</span>
            <span>Show this help</span>
          </div>
          <div class="flex justify-between">
            <span>Alt + S</span>
            <span>Open search</span>
          </div>
          <div class="flex justify-between">
            <span>Escape</span>
            <span>Close modals</span>
          </div>
        </div>
        <button class="btn-gold px-6 py-3 rounded-lg w-full mt-6" onclick="this.closest('.fixed').remove()">
          Close
        </button>
      </div>
    `;
    
    document.body.appendChild(helpModal);
    this.trapFocus(helpModal);
  }

  private openSearch(): void {
    const searchInput = document.querySelector('#global-search') as HTMLInputElement;
    if (searchInput) {
      searchInput.focus();
    }
  }

  // ARIA utilities
  public addAriaLabel(element: HTMLElement, label: string): void {
    element.setAttribute('aria-label', label);
  }

  public addAriaDescribedBy(element: HTMLElement, descriptionId: string): void {
    element.setAttribute('aria-describedby', descriptionId);
  }

  public markAsLiveRegion(element: HTMLElement, priority: 'polite' | 'assertive' = 'polite'): void {
    element.setAttribute('aria-live', priority);
    element.setAttribute('aria-atomic', 'true');
  }

  // Color contrast utilities
  public checkContrast(element: HTMLElement): boolean {
    const computedStyle = window.getComputedStyle(element);
    const backgroundColor = computedStyle.backgroundColor;
    const color = computedStyle.color;
    
    // Simple contrast check - in a real app, you'd use a proper contrast checking algorithm
    const hasBackground = backgroundColor && backgroundColor !== 'rgba(0, 0, 0, 0)';
    const hasColor = color && color !== 'rgb(0, 0, 0)';
    
    return hasBackground || hasColor;
  }

  // Screen reader utilities
  public createScreenReaderOnly(text: string): HTMLElement {
    const srOnly = document.createElement('span');
    srOnly.className = 'sr-only';
    srOnly.textContent = text;
    return srOnly;
  }

  public updateLiveRegion(elementId: string, content: string): void {
    const element = document.getElementById(elementId);
    if (element) {
      element.textContent = content;
    }
  }

  public destroy(): void {
    // Clean up all focus traps
    this.focusTraps.forEach((releaseHandler) => {
      releaseHandler();
    });
    this.focusTraps.clear();

    // Remove live announcer
    if (this.announcer) {
      this.announcer.remove();
    }
  }
}