export class ModalManager {
  private activeModals: Set<HTMLElement> = new Set();
  private backdrop: HTMLElement | null = null;

  public init(): void {
    this.createBackdrop();
    this.setupEventListeners();
  }

  private createBackdrop(): void {
    this.backdrop = document.createElement('div');
    this.backdrop.className = 'modal-backdrop fixed inset-0 bg-black bg-opacity-50 z-40 hidden';
    document.body.appendChild(this.backdrop);
  }

  private setupEventListeners(): void {
    // Close modals on escape key
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        this.closeAllModals();
      }
    });

    // Close modals on backdrop click
    if (this.backdrop) {
      this.backdrop.addEventListener('click', () => {
        this.closeAllModals();
      });
    }
  }

  public openModal(modal: HTMLElement, options: any = {}): void {
    this.activeModals.add(modal);
    modal.classList.remove('hidden');
    
    if (this.backdrop) {
      this.backdrop.classList.remove('hidden');
    }

    // Focus first focusable element
    const focusableElements = modal.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (focusableElements.length > 0) {
      (focusableElements[0] as HTMLElement).focus();
    }

    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Animate in
    if (typeof anime !== 'undefined') {
      anime({
        targets: modal,
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 300,
        easing: 'easeOutQuad'
      });
    }
  }

  public closeModal(modal: HTMLElement): void {
    this.activeModals.delete(modal);
    
    if (typeof anime !== 'undefined') {
      anime({
        targets: modal,
        opacity: [1, 0],
        scale: [1, 0.8],
        duration: 200,
        easing: 'easeInQuad',
        complete: () => {
          modal.classList.add('hidden');
          this.checkBackdrop();
        }
      });
    } else {
      modal.classList.add('hidden');
      this.checkBackdrop();
    }
  }

  private checkBackdrop(): void {
    if (this.activeModals.size === 0 && this.backdrop) {
      this.backdrop.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  public closeAllModals(): void {
    this.activeModals.forEach(modal => {
      modal.classList.add('hidden');
    });
    
    this.activeModals.clear();
    
    if (this.backdrop) {
      this.backdrop.classList.add('hidden');
    }
    
    document.body.style.overflow = '';
  }

  public createModal(content: string, options: any = {}): HTMLElement {
    const modal = document.createElement('div');
    modal.className = 'modal fixed inset-0 flex items-center justify-center z-50 hidden';
    modal.innerHTML = `
      <div class="modal-content bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-2xl">
        ${content}
      </div>
    `;
    
    document.body.appendChild(modal);
    return modal;
  }

  public destroy(): void {
    this.closeAllModals();
    
    if (this.backdrop) {
      this.backdrop.remove();
    }
  }
}