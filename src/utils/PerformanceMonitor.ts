export class PerformanceMonitor {
  private metrics: { [key: string]: number } = {};
  private observers: { [key: string]: PerformanceObserver } = {};

  constructor() {
    this.setupPerformanceObservers();
  }

  public init(): void {
    console.log('Performance monitoring initialized');
    this.trackCoreWebVitals();
  }

  private setupPerformanceObservers(): void {
    // Monitor navigation timing
    if ('performance' in window && 'timing' in performance) {
      window.addEventListener('load', () => {
        setTimeout(() => {
          this.measureNavigationTiming();
        }, 0);
      });
    }

    // Monitor resource loading
    if ('PerformanceObserver' in window) {
      this.setupResourceObserver();
      this.setupPaintObserver();
    }
  }

  private measureNavigationTiming(): void {
    const timing = performance.timing;
    
    this.metrics = {
      navigationStart: timing.navigationStart,
      domContentLoaded: timing.domContentLoadedEventEnd - timing.navigationStart,
      pageLoad: timing.loadEventEnd - timing.navigationStart,
      firstPaint: 0,
      firstContentfulPaint: 0
    };

    console.log('Navigation metrics:', this.metrics);
    
    // Log slow loading warnings
    if (this.metrics.pageLoad > 3000) {
      console.warn(`Slow page load: ${this.metrics.pageLoad}ms`);
    }
  }

  private setupResourceObserver(): void {
    try {
      this.observers.resources = new PerformanceObserver((list) => {
        const entries = list.getEntriesByType('resource') as PerformanceResourceTiming[];
        
        entries.forEach(entry => {
          // Monitor slow resources
          if (entry.duration > 2000) {
            console.warn(`Slow resource: ${entry.name} (${entry.duration}ms)`);
          }
          
          // Monitor large resources
          if (entry.transferSize && entry.transferSize > 1024 * 1024) { // > 1MB
            console.warn(`Large resource: ${entry.name} (${(entry.transferSize / 1024 / 1024).toFixed(2)}MB)`);
          }
        });
      });
      
      this.observers.resources.observe({ type: 'resource', buffered: true });
    } catch (e) {
      console.warn('Resource timing observer not supported');
    }
  }

  private setupPaintObserver(): void {
    try {
      this.observers.paint = new PerformanceObserver((list) => {
        const entries = list.getEntriesByType('paint') as PerformancePaintTiming[];
        
        entries.forEach(entry => {
          if (entry.name === 'first-paint') {
            this.metrics.firstPaint = entry.startTime;
          } else if (entry.name === 'first-contentful-paint') {
            this.metrics.firstContentfulPaint = entry.startTime;
          }
        });
        
        console.log('Paint metrics:', {
          firstPaint: this.metrics.firstPaint,
          firstContentfulPaint: this.metrics.firstContentfulPaint
        });
      });
      
      this.observers.paint.observe({ type: 'paint', buffered: true });
    } catch (e) {
      console.warn('Paint timing observer not supported');
    }
  }

  private trackCoreWebVitals(): void {
    // Track Largest Contentful Paint (LCP)
    if ('largestContentfulPaint' in performance) {
      this.trackLCP();
    }

    // Track First Input Delay (FID)
    if ('addEventListener' in document) {
      this.trackFID();
    }

    // Track Cumulative Layout Shift (CLS)
    if ('layoutShift' in performance) {
      this.trackCLS();
    }
  }

  private trackLCP(): void {
    let lcp = 0;
    
    const updateLCP = (entry: PerformanceEntry) => {
      if (entry.startTime > lcp) {
        lcp = entry.startTime;
        this.metrics.lcp = lcp;
        
        if (lcp > 2500) {
          console.warn(`Poor LCP: ${lcp}ms`);
        }
      }
    };

    new PerformanceObserver((list) => {
      list.getEntries().forEach(updateLCP);
    }).observe({ type: 'largest-contentful-paint', buffered: true });
  }

  private trackFID(): void {
    let fid = 0;
    
    document.addEventListener('click', (e) => {
      const entry = performance.getEntriesByType('first-input')[0] as PerformanceEntry;
      if (entry) {
        fid = entry.processingStart - entry.startTime;
        this.metrics.fid = fid;
        
        if (fid > 100) {
          console.warn(`Poor FID: ${fid}ms`);
        }
      }
    }, { once: true });
  }

  private trackCLS(): void {
    let cls = 0;
    
    new PerformanceObserver((list) => {
      list.getEntries().forEach((entry: any) => {
        if (!entry.hadRecentInput) {
          cls += entry.value;
          this.metrics.cls = cls;
          
          if (cls > 0.1) {
            console.warn(`Poor CLS: ${cls}`);
          }
        }
      });
    }).observe({ type: 'layout-shift', buffered: true });
  }

  public measureFunction<T>(name: string, fn: () => T): T {
    const start = performance.now();
    const result = fn();
    const end = performance.now();
    
    console.log(`${name} took ${end - start}ms`);
    return result;
  }

  public measureAsyncFunction<T>(name: string, fn: () => Promise<T>): Promise<T> {
    const start = performance.now();
    
    return fn().then(result => {
      const end = performance.now();
      console.log(`${name} took ${end - start}ms`);
      return result;
    });
  }

  public getMetrics(): { [key: string]: number } {
    return { ...this.metrics };
  }

  public logMetrics(): void {
    console.table(this.metrics);
  }

  public destroy(): void {
    Object.values(this.observers).forEach(observer => {
      observer.disconnect();
    });
    
    this.observers = {};
    this.metrics = {};
  }
}