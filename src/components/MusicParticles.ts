export class MusicParticles {
  private container: HTMLElement | null = null;
  private particles: HTMLElement[] = [];
  private animationId: number | null = null;
  private config = {
    count: 50,
    symbols: ['♪', '♫', '♬', '♩', '🎵', '🎶', '🎼', '🥁', '🎺', '🎸', '🎹', '🎷', '🎻'],
    colors: ['#ffc72c', '#0d2b56', '#5b92e5'],
    minSize: 8,
    maxSize: 20,
    minOpacity: 0.1,
    maxOpacity: 0.3,
    animationDuration: { min: 15, max: 25 }
  };

  public init(): void {
    this.container = document.getElementById('music-particles');
    if (!this.container) {
      this.createContainer();
    }
    
    this.createParticles();
    this.startAnimation();
  }

  private createContainer(): void {
    this.container = document.createElement('div');
    this.container.id = 'music-particles';
    this.container.className = 'fixed inset-0 pointer-events-none z-0';
    document.body.appendChild(this.container);
  }

  private createParticles(): void {
    if (!this.container) return;

    for (let i = 0; i < this.config.count; i++) {
      const particle = this.createParticle();
      this.particles.push(particle);
      this.container.appendChild(particle);
    }
  }

  private createParticle(): HTMLElement {
    const particle = document.createElement('div');
    const symbol = this.config.symbols[Math.floor(Math.random() * this.config.symbols.length)];
    const color = this.config.colors[Math.floor(Math.random() * this.config.colors.length)];
    const size = Math.random() * (this.config.maxSize - this.config.minSize) + this.config.minSize;
    const opacity = Math.random() * (this.config.maxOpacity - this.config.minOpacity) + this.config.minOpacity;
    const duration = Math.random() * (this.config.animationDuration.max - this.config.animationDuration.min) + this.config.animationDuration.min;
    
    particle.textContent = symbol;
    particle.style.cssText = `
      position: absolute;
      font-size: ${size}px;
      color: ${color};
      opacity: ${opacity};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      pointer-events: none;
      z-index: 1;
      filter: blur(0.5px);
      text-shadow: 0 0 5px currentColor;
      animation: float ${duration}s infinite linear;
    `;

    return particle;
  }

  private startAnimation(): void {
    // Add CSS animation if not already present
    if (!document.getElementById('particle-animation')) {
      this.addParticleAnimationCSS();
    }

    // Start the animation loop
    this.animateParticles();
  }

  private addParticleAnimationCSS(): void {
    const style = document.createElement('style');
    style.id = 'particle-animation';
    style.textContent = `
      @keyframes float {
        0% { 
          transform: translateY(100vh) rotate(0deg); 
          opacity: 0; 
        }
        10% { 
          opacity: var(--start-opacity, 0.3); 
        }
        90% { 
          opacity: var(--start-opacity, 0.3); 
        }
        100% { 
          transform: translateY(-100px) rotate(360deg); 
          opacity: 0; 
        }
      }
    `;
    document.head.appendChild(style);
  }

  private animateParticles(): void {
    const animate = () => {
      this.particles.forEach(particle => {
        const rect = particle.getBoundingClientRect();
        
        // Reset particle when it goes off screen
        if (rect.top < -100) {
          particle.style.left = `${Math.random() * 100}%`;
          particle.style.top = '100%';
          
          // Occasionally change symbol and color
          if (Math.random() < 0.1) {
            const newSymbol = this.config.symbols[Math.floor(Math.random() * this.config.symbols.length)];
            const newColor = this.config.colors[Math.floor(Math.random() * this.config.colors.length)];
            particle.textContent = newSymbol;
            particle.style.color = newColor;
          }
        }
      });
      
      this.animationId = requestAnimationFrame(animate);
    };
    
    animate();
  }

  public pause(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    
    this.particles.forEach(particle => {
      particle.style.animationPlayState = 'paused';
    });
  }

  public resume(): void {
    this.particles.forEach(particle => {
      particle.style.animationPlayState = 'running';
    });
    
    if (!this.animationId) {
      this.animateParticles();
    }
  }

  public destroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    
    this.particles.forEach(particle => particle.remove());
    this.particles = [];
    
    const style = document.getElementById('particle-animation');
    if (style) {
      style.remove();
    }
  }

  public setIntensity(intensity: number): void {
    const opacity = Math.max(0.05, Math.min(0.3, intensity * 0.3));
    
    this.particles.forEach(particle => {
      particle.style.opacity = opacity.toString();
    });
  }
}