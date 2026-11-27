// Performance Patterns
// Optimization techniques for 60fps animations

// Performance monitoring
export const performanceMonitor = {
  // Monitor frame rate
  monitorFPS: (callback) => {
    let lastTime = performance.now();
    let frameCount = 0;
    let fps = 0;

    const checkFrame = (currentTime) => {
      frameCount++;
      if (currentTime - lastTime >= 1000) {
        fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        callback(fps);
        frameCount = 0;
        lastTime = currentTime;
      }
      requestAnimationFrame(checkFrame);
    };

    requestAnimationFrame(checkFrame);
    return () => fps; // Return current FPS
  },

  // Measure animation performance
  measure: (animationFn) => {
    const start = performance.now();
    animationFn();
    const end = performance.now();
    return end - start;
  }
};

// GPU acceleration helpers
export const gpuAcceleration = {
  // Force GPU acceleration
  forceGPU: (element) => {
    element.style.willChange = 'transform, opacity';
    element.style.transform = 'translateZ(0)';
    element.style.backfaceVisibility = 'hidden';
  },

  // Remove GPU acceleration (after animation)
  removeGPU: (element) => {
    element.style.willChange = 'auto';
    element.style.transform = '';
    element.style.backfaceVisibility = '';
  }
};

// Throttle and debounce utilities
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

export const debounce = (func, wait) => {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
};

// RequestAnimationFrame polyfill and utilities
export const raf = {
  // Smooth animation frame
  animate: (callback) => {
    let startTime = null;
    const animationFrame = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      callback(progress);
      requestAnimationFrame(animationFrame);
    };
    return requestAnimationFrame(animationFrame);
  },

  // Cancel animation frame
  cancel: (frameId) => {
    cancelAnimationFrame(frameId);
  }
};

// Layout thrashing prevention
export const layoutThrashing = {
  // Batch DOM reads
  read: (elements) => {
    const measurements = [];
    elements.forEach(element => {
      measurements.push({
        width: element.offsetWidth,
        height: element.offsetHeight,
        rect: element.getBoundingClientRect()
      });
    });
    return measurements;
  },

  // Batch DOM writes
  write: (elements, styles) => {
    elements.forEach(element => {
      Object.assign(element.style, styles);
    });
  }
};

// Intersection Observer for performance
export const intersectionObserver = {
  // Observe elements for animation
  observe: (elements, callback, options = {}) => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          callback(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px'
    });

    elements.forEach(element => observer.observe(element));
    return observer;
  }
};

// Memory management
export const memoryManagement = {
  // Clean up animations
  cleanup: (animations) => {
    animations.forEach(animation => {
      if (animation && typeof animation.kill === 'function') {
        animation.kill();
      }
    });
  },

  // Weak reference for large objects
  createWeakRef: (obj) => {
    return new WeakRef(obj);
  }
};

// Performance budgets
export const performanceBudgets = {
  // Animation frame budget (16.67ms for 60fps)
  frameBudget: 16.67,

  // Check if frame is within budget
  isWithinBudget: (startTime) => {
    return (performance.now() - startTime) < 16.67;
  },

  // Warn if over budget
  warnIfOverBudget: (startTime, label = 'Animation') => {
    const duration = performance.now() - startTime;
    if (duration > 16.67) {
      console.warn(`${label} exceeded frame budget: ${duration.toFixed(2)}ms`);
    }
    return duration;
  }
};

// Reduced motion support
export const reducedMotion = {
  // Check if user prefers reduced motion
  prefersReducedMotion: () => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  // Get animation duration based on preference
  getDuration: (normalDuration, reducedDuration = 0.01) => {
    return reducedMotion.prefersReducedMotion() ? reducedDuration : normalDuration;
  },

  // Add listener for changes
  onChange: (callback) => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addEventListener('change', callback);
    return () => mediaQuery.removeEventListener('change', callback);
  }
};