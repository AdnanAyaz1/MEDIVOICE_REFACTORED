// Page transition patterns

import gsap from 'gsap';

// Fade transition
export const fadeTransition = {
  out: (element, options = {}) => {
    const { duration = 0.3, ease = "power2.in" } = options;
    return gsap.to(element, {
      opacity: 0,
      duration,
      ease
    });
  },
  in: (element, options = {}) => {
    const { duration = 0.3, ease = "power2.out" } = options;
    return gsap.fromTo(element,
      { opacity: 0 },
      { opacity: 1, duration, ease }
    );
  }
};

// Slide transition
export const slideTransition = {
  out: (element, options = {}) => {
    const { direction = "left", duration = 0.4, ease = "power2.in" } = options;
    const x = direction === "left" ? -100 : direction === "right" ? 100 : 0;
    const y = direction === "up" ? -100 : direction === "down" ? 100 : 0;
    
    return gsap.to(element, {
      x: `${x}%`,
      y: `${y}%`,
      opacity: 0,
      duration,
      ease
    });
  },
  in: (element, options = {}) => {
    const { direction = "left", duration = 0.4, ease = "power2.out" } = options;
    const x = direction === "left" ? 100 : direction === "right" ? -100 : 0;
    const y = direction === "up" ? 100 : direction === "down" ? -100 : 0;
    
    return gsap.fromTo(element,
      { x: `${x}%`, y: `${y}%`, opacity: 0 },
      { x: "0%", y: "0%", opacity: 1, duration, ease }
    );
  }
};

// Scale transition
export const scaleTransition = {
  out: (element, options = {}) => {
    const { scale = 0.9, duration = 0.3, ease = "power2.in" } = options;
    return gsap.to(element, {
      scale,
      opacity: 0,
      duration,
      ease
    });
  },
  in: (element, options = {}) => {
    const { scale = 1.1, duration = 0.4, ease = "back.out(1.7)" } = options;
    return gsap.fromTo(element,
      { scale, opacity: 0 },
      { scale: 1, opacity: 1, duration, ease }
    );
  }
};

// Flip transition (3D)
export const flipTransition = {
  out: (element, options = {}) => {
    const { rotateY = 90, duration = 0.4, ease = "power2.in" } = options;
    return gsap.to(element, {
      rotateY,
      opacity: 0,
      duration,
      ease,
      transformPerspective: 1000
    });
  },
  in: (element, options = {}) => {
    const { rotateY = -90, duration = 0.4, ease = "power2.out" } = options;
    return gsap.fromTo(element,
      { rotateY, opacity: 0 },
      { rotateY: 0, opacity: 1, duration, ease, transformPerspective: 1000 }
    );
  }
};

// Morph transition (shape change)
export const morphTransition = {
  init: (fromElement, toElement, options = {}) => {
    const { duration = 0.6, ease = "power3.inOut" } = options;
    
    const fromRect = fromElement.getBoundingClientRect();
    const toRect = toElement.getBoundingClientRect();
    
    return gsap.timeline()
      .to(fromElement, {
        x: toRect.left - fromRect.left,
        y: toRect.top - fromRect.top,
        width: toRect.width,
        height: toRect.height,
        borderRadius: window.getComputedStyle(toElement).borderRadius,
        duration,
        ease
      });
  }
};

// Shared element transition
export const sharedElementTransition = {
  init: (fromElement, toElement, options = {}) => {
    const { duration = 0.5, ease = "power3.inOut" } = options;
    
    const fromRect = fromElement.getBoundingClientRect();
    const toRect = toElement.getBoundingClientRect();
    
    const clone = fromElement.cloneNode(true);
    document.body.appendChild(clone);
    
    gsap.set(clone, {
      position: "fixed",
      top: fromRect.top,
      left: fromRect.left,
      width: fromRect.width,
      height: fromRect.height,
      zIndex: 9999,
      margin: 0
    });
    
    gsap.to(clone, {
      top: toRect.top,
      left: toRect.left,
      width: toRect.width,
      height: toRect.height,
      duration,
      ease,
      onComplete: () => clone.remove()
    });
  }
};

// Page transition orchestrator
export const pageTransition = {
  init: (outElement, inElement, options = {}) => {
    const {
      type = "fade",
      duration = 0.4,
      ease = "power2.inOut"
    } = options;
    
    const transition = {
      fade: fadeTransition,
      slide: slideTransition,
      scale: scaleTransition,
      flip: flipTransition
    }[type];
    
    const tl = gsap.timeline();
    
    tl.call(() => {
      transition.out(outElement, { duration: duration / 2, ease });
    })
    .set(inElement, { display: "block", opacity: 0 })
    .call(() => {
      transition.in(inElement, { duration: duration / 2, ease });
    })
    .set(outElement, { display: "none" });
    
    return tl;
  }
};