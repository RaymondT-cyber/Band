/* Pride of Casa Grande Marching Band Website - Enhanced Version
   Blue-Gold-White theme / 2025 refresh with music note particles */

class PrideOfCasaGrande {
  constructor() {
    this.currentPage = window.location.pathname.split('/').pop() || 'index.html';
    this.init();
  }

  init() {
    this.setupGlobalEventListeners();
    this.initializeAnimations();
    this.setupMusicParticles();
    this.setupEasterEggs();
    this.initializeRealTimeUpdates();
    this.fixNavigation();
  }

  setupGlobalEventListeners() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        e.preventDefault();
        const tgt = document.querySelector(anchor.getAttribute('href'));
        tgt?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Mobile menu toggle
    const btn = document.querySelector('.mobile-menu-button');
    const menu = document.querySelector('.mobile-menu');
    btn?.addEventListener('click', () => {
      menu.classList.toggle('hidden');
      this.animateMobileMenu();
    });

    // Button loading states and functionality
    document.querySelectorAll('.btn-gold').forEach(button => {
      button.addEventListener('click', (e) => {
        if (!button.classList.contains('loading')) {
          this.addButtonLoadingState(button);
          this.handleButtonClick(button, e);
        }
      });
    });

    // Image gallery functionality
    this.setupImageGallery();
    
    // Video modal functionality
    this.setupVideoModal();
  }

  fixNavigation() {
    // Remove target="_blank" from all navigation links
    document.querySelectorAll('nav a, .nav-link').forEach(link => {
      link.removeAttribute('target');
    });
  }

  setupMusicParticles() {
    // Create music note particles
    const particleContainer = document.getElementById('music-particles');
    if (particleContainer) {
      this.createMusicNotes(particleContainer);
    }
  }

  createMusicNotes(container) {
    const musicSymbols = ['♪', '♫', '♬', '♩', '🎵', '🎶', '🎼', '🥁', '🎺', '🎸', '🎹', '🎷', '🎻'];
    const colors = ['#ffc72c', '#0d2b56', '#5b92e5'];
    
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'music-particle';
      particle.style.cssText = `
        position: absolute;
        font-size: ${Math.random() * 20 + 8}px;
        color: ${colors[Math.floor(Math.random() * colors.length)]};
        opacity: ${Math.random() * 0.3 + 0.1};
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        pointer-events: none;
        z-index: 1;
        animation: float ${Math.random() * 20 + 15}s infinite linear;
        filter: blur(0.5px);
        text-shadow: 0 0 5px currentColor;
      `;
      particle.textContent = musicSymbols[Math.floor(Math.random() * musicSymbols.length)];
      container.appendChild(particle);
    }

    // Add floating animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  handleButtonClick(button, event) {
    const text = button.textContent.trim();
    
    // Add functionality based on button text
    if (text.includes('Upcoming Shows') || text.includes('View Schedule')) {
      window.location.href = 'concert.html';
    } else if (text.includes('Gallery') || text.includes('Photos & Videos')) {
      window.location.href = 'gallery.html';
    } else if (text.includes('Follow Us') || text.includes('Connect')) {
      window.open('https://www.instagram.com/pride_of_casagrande/', '_blank');
    } else if (text.includes('Achievements') || text.includes('Trophy')) {
      window.location.href = 'awards.html';
    } else {
      // Default action for other buttons
      this.showComingSoonModal('Feature', 'This feature is coming soon!');
    }
  }

  showComingSoonModal(title, message) {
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
  }

  openImageGallery() {
    const images = [
      'https://kimi-web-img.moonshot.cn/img/banddirector.com/4f8f00abc2f363681303eb63abb83b8dd511cc0e.jpg',
      'https://kimi-web-img.moonshot.cn/img/banddirector.com/eb73b910008a9e95ba22b1ce8f19372e06ad2504.jpg',
      'https://kimi-web-img.moonshot.cn/img/crowdfunding.ncsu.edu/775117e6b5a6a9bb54e45e314e7d2f3d82cace23.jpg',
      'https://kimi-web-img.moonshot.cn/img/cdn.pixabay.com/85a54cb6c5f55c110263bdd246f1600ca739224c.jpg',
      'https://kimi-web-img.moonshot.cn/img/www.brownsburgbands.com/ae666a0a535ba4113bfb6b1b3ac4a8f41cbe858c.jpg',
      'https://kimi-web-img.moonshot.cn/img/i.ytimg.com/58662138b9a682a6dcdedc29e30b10dad9195d56.jpg'
    ];

    const gallery = document.createElement('div');
    gallery.className = 'fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4';
    gallery.innerHTML = `
      <div class="bg-white rounded-lg max-w-4xl w-full max-h-full overflow-auto">
        <div class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h3 class="text-2xl font-bold text-blue-900">Band Gallery</h3>
            <button class="text-gray-500 hover:text-gray-700 text-2xl" onclick="this.closest('.fixed').remove()">×</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${images.map(img => `
              <div class="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <img src="${img}" alt="Band Performance" class="w-full h-full object-cover">
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(gallery);
  }

  showSocialLinks() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
      <div class="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
        <div class="text-4xl mb-4">📱</div>
        <h3 class="text-2xl font-bold text-blue-900 mb-6">Follow Pride of Casa Grande</h3>
        <div class="space-y-4">
          <a href="#" class="flex items-center justify-center space-x-3 p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            <i class="fab fa-facebook"></i>
            <span>Facebook</span>
          </a>
          <a href="#" class="flex items-center justify-center space-x-3 p-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition">
            <i class="fab fa-instagram"></i>
            <span>Instagram</span>
          </a>
          <a href="#" class="flex items-center justify-center space-x-3 p-3 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition">
            <i class="fab fa-twitter"></i>
            <span>Twitter</span>
          </a>
          <a href="#" class="flex items-center justify-center space-x-3 p-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
            <i class="fab fa-youtube"></i>
            <span>YouTube</span>
          </a>
        </div>
        <button class="btn-gold px-6 py-3 rounded-lg mt-6" onclick="this.closest('.fixed').remove()">
          Close
        </button>
      </div>
    `;
    document.body.appendChild(modal);
  }

  setupImageGallery() {
    // Add hover effects to images
    document.querySelectorAll('img').forEach(img => {
      img.addEventListener('mouseenter', () => {
        img.style.transform = 'scale(1.05)';
        img.style.transition = 'transform 0.3s ease';
      });
      img.addEventListener('mouseleave', () => {
        img.style.transform = 'scale(1)';
      });
    });
  }

  setupVideoModal() {
    // Add video placeholder functionality
    document.querySelectorAll('.video-placeholder, .video-thumbnail').forEach(video => {
      video.addEventListener('click', () => {
        this.showComingSoonModal('Performance Video', 'Performance videos coming soon! Check back for updates.');
      });
    });
  }

  initializeAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          anime({
            targets: entry.target,
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 800,
            easing: 'easeOutQuad',
            delay: entry.target.dataset.delay || 0
          });
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in, .band-card, .achievement-card, .member-card, .timeline-item').forEach((el, i) => {
      el.style.opacity = '0';
      el.dataset.delay = i * 100;
      observer.observe(el);
    });
  }

  setupEasterEggs() {
    // Konami code easter egg
    let k = [];
    const seq = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    document.addEventListener('keydown', e => {
      k.push(e.keyCode);
      if (k.length > seq.length) k.shift();
      if (k.join(',') === seq.join(',')) {
        this.triggerKonamiEasterEgg();
        k = [];
      }
    });
  }

  triggerKonamiEasterEgg() {
    this.createConfetti();
    this.showNotification('🎉 Konami Code Activated! Pride of Casa Grande Rocks!', 'success');
    document.body.style.filter = 'hue-rotate(180deg)';
    setTimeout(() => document.body.style.filter = 'hue-rotate(0deg)', 3000);
  }

  createConfetti() {
    const colors = ['#ffc72c', '#0d2b56', '#ffffff'];
    for (let i = 0; i < 50; i++) {
      const d = document.createElement('div');
      d.style.cssText = `position:fixed;width:10px;height:10px;background:${colors[Math.floor(Math.random() * colors.length)]};top:-10px;left:${Math.random() * 100}vw;z-index:1000;pointer-events:none;`;
      document.body.appendChild(d);
      anime({ targets: d, translateY: '100vh', rotate: '720deg', duration: 3000, easing: 'easeInQuad', complete: () => d.remove() });
    }
  }

  addButtonLoadingState(button) {
    button.classList.add('loading');
    const orig = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Loading...';
    setTimeout(() => {
      button.classList.remove('loading');
      button.innerHTML = orig;
    }, 2000);
  }

  animateMobileMenu() {
    const menu = document.querySelector('.mobile-menu');
    if (menu && !menu.classList.contains('hidden')) {
      anime({
        targets: menu,
        opacity: [0, 1],
        translateY: [-20, 0],
        duration: 300,
        easing: 'easeOutQuad'
      });
    }
  }

  initializeRealTimeUpdates() {
    setInterval(() => this.updateLiveTicker(), 30000);
    setInterval(() => this.updateClock(), 1000);
  }

  updateLiveTicker() {
    const ticker = document.querySelector('.marquee-text');
    if (ticker) {
      anime({
        targets: ticker,
        textShadow: ['0 0 5px #ffc72c', '0 0 20px #ffc72c', '0 0 5px #ffc72c'],
        duration: 1000,
        easing: 'easeInOutQuad'
      });
    }
  }

  updateClock() {
    const clocks = document.querySelectorAll('.live-clock');
    const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    clocks.forEach(c => {
      c.textContent = t;
      c.style.color = 'var(--bright-gold)';
    });
  }

  showNotification(msg, type = 'info') {
    const colors = {
      success: 'from-yellow-400 to-yellow-500',
      error: 'from-red-600 to-red-700',
      info: 'from-blue-600 to-blue-700',
      warning: 'from-yellow-600 to-orange-600'
    };
    const n = document.createElement('div');
    n.className = `fixed top-20 right-6 bg-gradient-to-r ${colors[type]} text-blue-900 px-6 py-3 rounded-lg shadow-lg z-50 translate-x-full`;
    n.innerHTML = `<div class="flex items-center space-x-3"><i class="fas fa-${type==='success'?'check-circle':type==='error'?'exclamation-circle':'info-circle'}"></i><span>${msg}</span></div>`;
    document.body.appendChild(n);
    anime({
      targets: n,
      translateX: [100, 0],
      opacity: [0, 1],
      duration: 500,
      easing: 'easeOutQuad',
      complete: () => setTimeout(() => {
        anime({
          targets: n,
          translateX: [0, 100],
          opacity: [1, 0],
          duration: 500,
          easing: 'easeInQuad',
          complete: () => n.remove()
        });
      }, 4000)
    });
  }

  formatDate(d) {
    return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).format(d);
  }

  animateNumber(el, start, end, dur = 2000) {
    const o = { value: start };
    anime({
      targets: o,
      value: end,
      duration: dur,
      easing: 'easeOutQuad',
      update: () => el.textContent = Math.round(o.value)
    });
  }

  trackPerformance() {
    window.addEventListener('load', () => {
      const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
      console.log(`Page load time: ${loadTime}ms`);
    });
  }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
  const app = new PrideOfCasaGrande();
  app.trackPerformance();
  window.PrideOfCasaGrande = PrideOfCasaGrande;
});