// Scroll animation patterns using GSAP ScrollTrigger

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Simple reveal animation
export const scrollReveal = {
  init: (element, options = {}) => {
    const {
      y = 50,
      opacity = 0,
      duration = 0.8,
      ease = "power3.out",
      start = "top 80%"
    } = options;
    
    return gsap.from(element, {
      y,
      opacity,
      duration,
      ease,
      scrollTrigger: {
        trigger: element,
        start,
        toggleActions: "play none none none"
      }
    });
  }
};

// Staggered reveal for multiple elements
export const staggerReveal = {
  init: (elements, options = {}) => {
    const {
      y = 30,
      opacity = 0,
      stagger = 0.1,
      duration = 0.6,
      ease = "power2.out",
      start = "top 80%"
    } = options;
    
    return gsap.from(elements, {
      y,
      opacity,
      stagger,
      duration,
      ease,
      scrollTrigger: {
        trigger: elements[0],
        start,
        toggleActions: "play none none none"
      }
    });
  }
};

// Parallax effect
export const parallax = {
  init: (element, options = {}) => {
    const {
      yPercent = 30,
      ease = "none"
    } = options;
    
    return gsap.to(element, {
      yPercent,
      ease,
      scrollTrigger: {
        trigger: element.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  }
};

// Pin section during scroll
export const pinSection = {
  init: (element, options = {}) => {
    const {
      end = "+=1000",
      scrub = 1
    } = options;
    
    return ScrollTrigger.create({
      trigger: element,
      start: "top top",
      end,
      pin: true,
      scrub
    });
  }
};

// Horizontal scroll
export const horizontalScroll = {
  init: (container, elements, options = {}) => {
    const {
      scrub = 1,
      snap = 1 / (elements.length - 1)
    } = options;
    
    return gsap.to(elements, {
      xPercent: -100 * (elements.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub,
        snap,
        end: () => "+=" + (container.offsetWidth * elements.length)
      }
    });
  }
};

// Text reveal (word by word)
export const textReveal = {
  init: (element, options = {}) => {
    const {
      y = 30,
      opacity = 0,
      stagger = 0.05,
      duration = 0.5,
      ease = "power2.out"
    } = options;
    
    // Split text into words
    const words = element.textContent.split(" ");
    element.innerHTML = words.map(word => 
      `<span style="display: inline-block; overflow: hidden;">
        <span style="display: inline-block;">${word}</span>
      </span>`
    ).join(" ");
    
    const wordElements = element.querySelectorAll("span > span");
    
    return gsap.from(wordElements, {
      y,
      opacity,
      stagger,
      duration,
      ease,
      scrollTrigger: {
        trigger: element,
        start: "top 80%"
      }
    });
  }
};

// Progress bar
export const progressBar = {
  init: (element, options = {}) => {
    const {
      trigger = document.body,
      start = "top top",
      end = "bottom bottom",
      scaleX = 1
    } = options;
    
    return gsap.to(element, {
      scaleX,
      ease: "none",
      scrollTrigger: {
        trigger,
        start,
        end,
        scrub: true
      }
    });
  }
};

// Scale on scroll
export const scaleOnScroll = {
  init: (element, options = {}) => {
    const {
      from = 0.8,
      to = 1,
      start = "top bottom",
      end = "top center"
    } = options;
    
    return gsap.fromTo(element, 
      { scale: from },
      {
        scale: to,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start,
          end,
          scrub: true
        }
      }
    );
  }
};

// Rotate on scroll
export const rotateOnScroll = {
  init: (element, options = {}) => {
    const {
      from = -10,
      to = 0,
      start = "top bottom",
      end = "top center"
    } = options;
    
    return gsap.fromTo(element,
      { rotation: from },
      {
        rotation: to,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start,
          end,
          scrub: true
        }
      }
    );
  }
};