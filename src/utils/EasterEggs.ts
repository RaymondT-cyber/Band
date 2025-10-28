import { EventEmitter } from './EventEmitter';

export class EasterEggs extends EventEmitter {
  private konamiCode: number[] = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
  private userInput: number[] = [];
  private activated = false;

  constructor() {
    super();
    this.setupEventListeners();
  }

  public init(): void {
    // Easter eggs are already set up in constructor
    console.log('🎵 Easter eggs initialized');
  }

  private setupEventListeners(): void {
    // Konami code listener
    document.addEventListener('keydown', (e: KeyboardEvent) => {
      this.handleKonamiCode(e);
    });

    // Click-based easter eggs
    this.setupClickEasterEggs();

    // Timer-based easter eggs
    this.setupTimerEasterEggs();
  }

  private handleKonamiCode(e: KeyboardEvent): void {
    this.userInput.push(e.keyCode);
    
    // Keep only the last 10 key presses
    if (this.userInput.length > this.konamiCode.length) {
      this.userInput.shift();
    }

    // Check if Konami code is entered
    if (this.userInput.join(',') === this.konamiCode.join(',')) {
      this.triggerKonamiEasterEgg();
      this.userInput = []; // Reset input
    }
  }

  private triggerKonamiEasterEgg(): void {
    if (this.activated) return;
    
    this.activated = true;
    this.createConfetti();
    this.showNotification('🎉 Konami Code Activated! Pride of Casa Grande Rocks!', 'success');
    
    // Apply visual effect
    document.body.style.filter = 'hue-rotate(180deg)';
    
    setTimeout(() => {
      document.body.style.filter = 'hue-rotate(0deg)';
      this.activated = false;
    }, 3000);

    this.emit('easterEgg:activated', { type: 'konami' });
  }

  private createConfetti(): void {
    const colors = ['#ffc72c', '#0d2b56', '#ffffff'];
    
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        top: -10px;
        left: ${Math.random() * 100}vw;
        z-index: 1000;
        pointer-events: none;
        border-radius: 50%;
      `;
      
      document.body.appendChild(confetti);
      
      if (typeof anime !== 'undefined') {
        anime({
          targets: confetti,
          translateY: '100vh',
          rotate: '720deg',
          duration: 3000,
          easing: 'easeInQuad',
          complete: () => confetti.remove()
        });
      } else {
        // Fallback animation
        setTimeout(() => confetti.remove(), 3000);
      }
    }
  }

  private setupClickEasterEggs(): void {
    // Hidden click areas
    const logo = document.querySelector('nav img[alt*="Pride"]');
    if (logo) {
      let clickCount = 0;
      logo.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 5) {
          this.showNotification('🎵 You found the secret logo click! Go Pride!', 'info');
          clickCount = 0;
        }
      });
    }

    // Title easter egg
    const title = document.querySelector('h1');
    if (title) {
      title.addEventListener('dblclick', () => {
        this.animateTitle(title as HTMLElement);
      });
    }
  }

  private animateTitle(title: HTMLElement): void {
    if (typeof anime !== 'undefined') {
      anime({
        targets: title,
        scale: [1, 1.1, 1],
        rotate: [0, 5, -5, 0],
        duration: 1000,
        easing: 'easeInOutQuad'
      });
    }
  }

  private setupTimerEasterEggs(): void {
    // Random music note popup
    setInterval(() => {
      if (Math.random() < 0.1) { // 10% chance every 30 seconds
        this.showRandomMusicNote();
      }
    }, 30000);
  }

  private showRandomMusicNote(): void {
    const notes = ['♪', '♫', '♬', '♩'];
    const note = document.createElement('div');
    note.textContent = notes[Math.floor(Math.random() * notes.length)];
    note.style.cssText = `
      position: fixed;
      font-size: 24px;
      color: #ffc72c;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      z-index: 9999;
      pointer-events: none;
      opacity: 0;
    `;
    
    document.body.appendChild(note);
    
    if (typeof anime !== 'undefined') {
      anime({
        targets: note,
        opacity: [0, 1, 0],
        scale: [0, 1.5, 0],
        rotate: '360deg',
        duration: 2000,
        easing: 'easeInOutQuad',
        complete: () => note.remove()
      });
    } else {
      note.remove();
    }
  }

  private showNotification(message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info'): void {
    const colors = {
      success: 'from-yellow-400 to-yellow-500',
      error: 'from-red-600 to-red-700',
      info: 'from-blue-600 to-blue-700',
      warning: 'from-yellow-600 to-orange-600'
    };
    
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-6 bg-gradient-to-r ${colors[type]} text-blue-900 px-6 py-3 rounded-lg shadow-lg z-50 translate-x-full`;
    notification.innerHTML = `<div class="flex items-center space-x-3"><i class="fas fa-${type==='success'?'check-circle':type==='error'?'exclamation-circle':'info-circle'}"></i><span>${message}</span></div>`;
    
    document.body.appendChild(notification);
    
    if (typeof anime !== 'undefined') {
      anime({
        targets: notification,
        translateX: [100, 0],
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutQuad',
        complete: () => setTimeout(() => {
          anime({
            targets: notification,
            translateX: [0, 100],
            opacity: [1, 0],
            duration: 500,
            easing: 'easeInQuad',
            complete: () => notification.remove()
          });
        }, 4000)
      });
    } else {
      setTimeout(() => notification.remove(), 4000);
    }
  }

  public destroy(): void {
    this.removeAllListeners();
    this.userInput = [];
  }
}