export class Navigation {
  private mobileMenuButton: HTMLElement | null = null;
  private mobileMenu: HTMLElement | null = null;
  private megaDropdown: HTMLElement | null = null;
  private isMobileMenuOpen = false;
  private isMegaDropdownOpen = false;

  public init(): void {
    this.setupMobileMenu();
    this.setupMegaDropdown();
    this.setupKeyboardNavigation();
    this.setupSearchShortcut();
  }

  private setupMobileMenu(): void {
    this.mobileMenuButton = document.querySelector('.mobile-menu-button');
    this.mobileMenu = document.querySelector('.mobile-menu');

    if (this.mobileMenuButton && this.mobileMenu) {
      this.mobileMenuButton.addEventListener('click', () => {
        this.toggleMobileMenu();
      });
    }
  }

  private toggleMobileMenu(): void {
    if (!this.mobileMenu) return;

    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    
    if (this.isMobileMenuOpen) {
      this.mobileMenu.classList.remove('hidden');
      this.animateMobileMenuOpen();
    } else {
      this.animateMobileMenuClose();
    }
  }

  private animateMobileMenuOpen(): void {
    if (!this.mobileMenu) return;

    if (typeof anime !== 'undefined') {
      anime({
        targets: this.mobileMenu,
        opacity: [0, 1],
        translateY: [-20, 0],
        duration: 300,
        easing: 'easeOutQuad'
      });
    }
  }

  private animateMobileMenuClose(): void {
    if (!this.mobileMenu) return;

    if (typeof anime !== 'undefined') {
      anime({
        targets: this.mobileMenu,
        opacity: [1, 0],
        translateY: [0, -20],
        duration: 200,
        easing: 'easeInQuad',
        complete: () => {
          this.mobileMenu!.classList.add('hidden');
        }
      });
    } else {
      this.mobileMenu.classList.add('hidden');
    }
  }

  private setupMegaDropdown(): void {
    // Create mega dropdown for desktop navigation
    this.createMegaDropdown();
    
    // Setup hover events for desktop
    const programsLink = document.querySelector('a[href="#programs"]');
    if (programsLink) {
      programsLink.addEventListener('mouseenter', () => {
        this.showMegaDropdown();
      });
    }

    // Hide dropdown when mouse leaves
    if (this.megaDropdown) {
      this.megaDropdown.addEventListener('mouseleave', () => {
        this.hideMegaDropdown();
      });
    }
  }

  private createMegaDropdown(): void {
    const nav = document.querySelector('nav .hidden.md\\:flex');
    if (!nav) return;

    this.megaDropdown = document.createElement('div');
    this.megaDropdown.className = 'mega-dropdown absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b-2 border-yellow-400 shadow-lg hidden z-40';
    this.megaDropdown.innerHTML = `
      <div class="max-w-7xl mx-auto px-6 py-8">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="space-y-4">
            <h3 class="text-lg font-bold text-blue-900">Marching Band</h3>
            <ul class="space-y-2">
              <li><a href="index.html" class="text-blue-900 hover:text-yellow-500 transition">Home</a></li>
              <li><a href="band-staff.html" class="text-blue-900 hover:text-yellow-500 transition">Band & Staff</a></li>
              <li><a href="awards.html" class="text-blue-900 hover:text-yellow-500 transition">Awards & Scores</a></li>
              <li><a href="history.html" class="text-blue-900 hover:text-yellow-500 transition">History & Shows</a></li>
            </ul>
          </div>
          <div class="space-y-4">
            <h3 class="text-lg font-bold text-blue-900">Performing Groups</h3>
            <ul class="space-y-2">
              <li><a href="concert.html" class="text-blue-900 hover:text-yellow-500 transition">Concert Season</a></li>
              <li><a href="winter-guard.html" class="text-blue-900 hover:text-yellow-500 transition">Winter Guard</a></li>
              <li><a href="winter-percussion.html" class="text-blue-900 hover:text-yellow-500 transition">Winter Percussion</a></li>
            </ul>
          </div>
          <div class="space-y-4">
            <h3 class="text-lg font-bold text-blue-900">Media & Resources</h3>
            <ul class="space-y-2">
              <li><a href="gallery.html" class="text-blue-900 hover:text-yellow-500 transition">Photo Gallery</a></li>
              <li><a href="#" class="text-blue-900 hover:text-yellow-500 transition">Videos</a></li>
              <li><a href="#" class="text-blue-900 hover:text-yellow-500 transition">Calendar</a></li>
            </ul>
          </div>
          <div class="space-y-4">
            <h3 class="text-lg font-bold text-blue-900">Support</h3>
            <ul class="space-y-2">
              <li><a href="volunteer.html" class="text-blue-900 hover:text-yellow-500 transition">Volunteer & Donate</a></li>
              <li><a href="#" class="text-blue-900 hover:text-yellow-500 transition">Booster Club</a></li>
              <li><a href="#" class="text-blue-900 hover:text-yellow-500 transition">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
    `;

    nav.appendChild(this.megaDropdown);
  }

  private showMegaDropdown(): void {
    if (!this.megaDropdown) return;

    this.isMegaDropdownOpen = true;
    this.megaDropdown.classList.remove('hidden');

    if (typeof anime !== 'undefined') {
      anime({
        targets: this.megaDropdown,
        opacity: [0, 1],
        translateY: [-10, 0],
        duration: 200,
        easing: 'easeOutQuad'
      });
    }
  }

  private hideMegaDropdown(): void {
    if (!this.megaDropdown) return;

    this.isMegaDropdownOpen = false;

    if (typeof anime !== 'undefined') {
      anime({
        targets: this.megaDropdown,
        opacity: [1, 0],
        translateY: [0, -10],
        duration: 150,
        easing: 'easeInQuad',
        complete: () => {
          this.megaDropdown!.classList.add('hidden');
        }
      });
    } else {
      this.megaDropdown.classList.add('hidden');
    }
  }

  private setupKeyboardNavigation(): void {
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      // Close mobile menu on Escape
      if (e.key === 'Escape' && this.isMobileMenuOpen) {
        this.toggleMobileMenu();
      }

      // Navigate mega dropdown with arrow keys
      if (this.isMegaDropdownOpen) {
        this.handleMegaDropdownKeyboard(e);
      }
    });
  }

  private handleMegaDropdownKeyboard(e: KeyboardEvent): void {
    const links = this.megaDropdown?.querySelectorAll('a');
    if (!links) return;

    const currentIndex = Array.from(links).findIndex(link => link === document.activeElement);
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % links.length;
        links[nextIndex].focus();
        break;
      case 'ArrowUp':
        e.preventDefault();
        const prevIndex = currentIndex <= 0 ? links.length - 1 : currentIndex - 1;
        links[prevIndex].focus();
        break;
      case 'Escape':
        this.hideMegaDropdown();
        break;
    }
  }

  private setupSearchShortcut(): void {
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault();
        this.toggleSearch();
      }
    });
  }

  private toggleSearch(): void {
    const searchInput = document.querySelector('#global-search') as HTMLInputElement;
    if (searchInput) {
      searchInput.focus();
      searchInput.select();
    }
  }

  public closeAllMenus(): void {
    if (this.isMobileMenuOpen) {
      this.toggleMobileMenu();
    }
    
    if (this.isMegaDropdownOpen) {
      this.hideMegaDropdown();
    }
  }

  public destroy(): void {
    this.closeAllMenus();
    
    if (this.megaDropdown) {
      this.megaDropdown.remove();
    }
  }
}