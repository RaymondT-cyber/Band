export class SearchManager {
  private searchInput: HTMLInputElement | null = null;
  private searchResults: HTMLElement | null = null;
  private isSearchOpen = false;
  private fuse: any = null;
  private searchData: any[] = [];

  public init(): void {
    this.createSearchUI();
    this.setupEventListeners();
    this.loadSearchData();
  }

  private createSearchUI(): void {
    // Create search container
    const searchContainer = document.createElement('div');
    searchContainer.id = 'global-search-container';
    searchContainer.className = 'fixed top-20 left-0 right-0 z-50 hidden';
    searchContainer.innerHTML = `
      <div class="max-w-2xl mx-auto px-4">
        <div class="bg-white rounded-lg shadow-2xl border-2 border-yellow-400 overflow-hidden">
          <div class="flex items-center p-4">
            <i class="fas fa-search text-blue-900 mr-3"></i>
            <input 
              id="global-search" 
              type="text" 
              placeholder="Search shows, staff, gallery... (Ctrl+K)"
              class="flex-1 outline-none text-blue-900"
              autocomplete="off"
            >
            <button id="close-search" class="ml-3 text-gray-500 hover:text-gray-700">
              <i class="fas fa-times"></i>
            </button>
          </div>
          <div id="search-results" class="max-h-96 overflow-y-auto border-t border-gray-200 hidden">
            <!-- Search results will be populated here -->
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(searchContainer);
    
    this.searchInput = searchContainer.querySelector('#global-search') as HTMLInputElement;
    this.searchResults = searchContainer.querySelector('#search-results') as HTMLElement;
  }

  private setupEventListeners(): void {
    if (!this.searchInput || !this.searchResults) return;

    // Search input events
    this.searchInput.addEventListener('input', (e) => {
      this.performSearch((e.target as HTMLInputElement).value);
    });

    this.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeSearch();
      }
    });

    // Close button
    const closeBtn = document.getElementById('close-search');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.closeSearch();
      });
    }

    // Close on backdrop click
    document.getElementById('global-search-container')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        this.closeSearch();
      }
    });
  }

  private loadSearchData(): void {
    // Mock search data - in a real app, this would come from an API
    this.searchData = [
      { title: 'Home', url: 'index.html', type: 'page', description: 'Main landing page' },
      { title: 'Band & Staff', url: 'band-staff.html', type: 'page', description: 'Meet our directors and staff' },
      { title: 'Awards & Scores', url: 'awards.html', type: 'page', description: 'Competition results and achievements' },
      { title: 'Photo Gallery', url: 'gallery.html', type: 'page', description: 'Photos from performances and events' },
      { title: 'Concert Season', url: 'concert.html', type: 'page', description: 'Concert band program information' },
      { title: 'Winter Guard', url: 'winter-guard.html', type: 'page', description: 'Winter guard program details' },
      { title: 'Winter Percussion', url: 'winter-percussion.html', type: 'page', description: 'Indoor percussion ensemble' },
      { title: 'Martin Hebda', url: 'band-staff.html#martin', type: 'staff', description: 'Band Director' },
      { title: 'Sarah Chen', url: 'band-staff.html#sarah', type: 'staff', description: 'Assistant Director' },
      { title: '2025 Season', url: 'history.html#2025', type: 'show', description: 'Current competitive show' },
      { title: 'Regional Championships', url: 'awards.html#regional', type: 'event', description: '2025 Regional Competition' },
      { title: 'Volunteer Opportunities', url: 'volunteer.html', type: 'page', description: 'How to support the band' }
    ];

    // Initialize Fuse.js for fuzzy searching
    if (typeof Fuse !== 'undefined') {
      this.fuse = new Fuse(this.searchData, {
        keys: ['title', 'description'],
        threshold: 0.3,
        includeScore: true
      });
    }
  }

  public openSearch(): void {
    const container = document.getElementById('global-search-container');
    if (!container) return;

    this.isSearchOpen = true;
    container.classList.remove('hidden');
    
    // Focus search input
    setTimeout(() => {
      this.searchInput?.focus();
    }, 100);

    // Animate in
    if (typeof anime !== 'undefined') {
      anime({
        targets: container,
        opacity: [0, 1],
        translateY: [-20, 0],
        duration: 200,
        easing: 'easeOutQuad'
      });
    }
  }

  public closeSearch(): void {
    const container = document.getElementById('global-search-container');
    if (!container) return;

    this.isSearchOpen = false;

    if (typeof anime !== 'undefined') {
      anime({
        targets: container,
        opacity: [1, 0],
        translateY: [0, -20],
        duration: 150,
        easing: 'easeInQuad',
        complete: () => {
          container.classList.add('hidden');
          this.clearSearch();
        }
      });
    } else {
      container.classList.add('hidden');
      this.clearSearch();
    }
  }

  private performSearch(query: string): void {
    if (!this.searchResults) return;

    if (query.length < 2) {
      this.searchResults.classList.add('hidden');
      return;
    }

    let results: any[] = [];

    if (this.fuse) {
      // Use Fuse.js for fuzzy searching
      const fuseResults = this.fuse.search(query);
      results = fuseResults.map(result => result.item).slice(0, 10);
    } else {
      // Fallback to simple string matching
      results = this.searchData.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 10);
    }

    this.displayResults(results);
  }

  private displayResults(results: any[]): void {
    if (!this.searchResults) return;

    if (results.length === 0) {
      this.searchResults.innerHTML = `
        <div class="p-4 text-center text-gray-500">
          <i class="fas fa-search text-2xl mb-2"></i>
          <p>No results found</p>
        </div>
      `;
    } else {
      this.searchResults.innerHTML = results.map(result => `
        <a href="${result.url}" class="block p-4 hover:bg-gray-50 border-b border-gray-100 last:border-b-0">
          <div class="flex items-center">
            <div class="flex-shrink-0 mr-3">
              <i class="fas fa-${this.getIconForType(result.type)} text-blue-900"></i>
            </div>
            <div class="flex-1">
              <h4 class="font-semibold text-blue-900">${result.title}</h4>
              <p class="text-sm text-gray-600">${result.description}</p>
              <span class="inline-block mt-1 px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">${result.type}</span>
            </div>
          </div>
        </a>
      `).join('');
    }

    this.searchResults.classList.remove('hidden');
  }

  private getIconForType(type: string): string {
    const icons: { [key: string]: string } = {
      page: 'file',
      staff: 'user',
      show: 'music',
      event: 'calendar'
    };
    return icons[type] || 'circle';
  }

  private clearSearch(): void {
    if (this.searchInput) {
      this.searchInput.value = '';
    }
    if (this.searchResults) {
      this.searchResults.classList.add('hidden');
      this.searchResults.innerHTML = '';
    }
  }

  public destroy(): void {
    const container = document.getElementById('global-search-container');
    if (container) {
      container.remove();
    }
  }
}