// GSAP Animation Patterns
// Common patterns for production-quality animations

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Initialize GSAP defaults
export const initGSAP = () => {
  gsap.defaults({
    duration: 0.3,
    ease: "power3.out"
  });
};

// Animation Patterns Object
export const patterns = {
  // Button hover micro-interaction
  buttonHover: {
    enter: (element) => gsap.to(element, {
      scale: 1.05,
      duration: 0.2,
      ease: "power2.out"
    }),
    leave: (element) => gsap.to(element, {
      scale: 1,
      duration: 0.2,
      ease: "power2.inOut"
    }),
    press: (element) => gsap.to(element, {
      scale: 0.95,
      duration: 0.1
    })
  },

  // Scroll reveal animation
  scrollReveal: (element, options = {}) => {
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
  },

  // Staggered list animation
  staggerList: (elements, options = {}) => {
    const {
      y = 30,
      opacity = 0,
      stagger = 0.1,
      duration = 0.6,
      ease = "power2.out"
    } = options;

    return gsap.from(elements, {
      y,
      opacity,
      stagger,
      duration,
      ease
    });
  },

  // Parallax effect
  parallax: (element, options = {}) => {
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
  },

  // Hero entrance sequence
  heroEntrance: (elements) => {
    const tl = gsap.timeline({ delay: 0.2 });

    tl.from(elements.eyebrow, {
      y: 20,
      opacity: 0,
      duration: 0.6
    })
    .from(elements.title, {
      y: 40,
      opacity: 0,
      duration: 0.8
    }, "-=0.3")
    .from(elements.subtitle, {
      y: 30,
      opacity: 0,
      duration: 0.6
    }, "-=0.4")
    .from(elements.cta, {
      y: 20,
      opacity: 0,
      scale: 0.9,
      duration: 0.5
    }, "-=0.3");

    return tl;
  },

  // Modal animation
  modal: {
    open: (overlay, modal) => {
      const tl = gsap.timeline();
      tl.fromTo(overlay,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }
      )
      .fromTo(modal,
        { scale: 0.9, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.7)" },
        "-=0.1"
      );
      return tl;
    },
    close: (overlay, modal) => {
      const tl = gsap.timeline();
      tl.to(modal, {
        scale: 0.9,
        opacity: 0,
        y: 20,
        duration: 0.3
      })
      .to(overlay, {
        opacity: 0,
        duration: 0.3
      }, "-=0.2");
      return tl;
    }
  },

  // Text reveal (word by word)
  textReveal: (element, options = {}) => {
    const {
      y = 30,
      opacity = 0,
      stagger = 0.05,
      duration = 0.5,
      ease = "power2.out"
    } = options;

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
  },

  // Loading spinner
  loadingSpinner: (element) => {
    return gsap.to(element, {
      rotation: 360,
      duration: 1,
      ease: "none",
      repeat: -1
    });
  },

  // Ripple effect
  ripple: (element, x, y) => {
    const ripple = document.createElement("span");
    ripple.style.position = "absolute";
    ripple.style.borderRadius = "50%";
    ripple.style.background = "rgba(255, 255, 255, 0.3)";
    ripple.style.pointerEvents = "none";
    element.appendChild(ripple);

    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    gsap.set(ripple, {
      width: size,
      height: size,
      x: x - rect.left - size / 2,
      y: y - rect.top - size / 2,
      scale: 0
    });

    gsap.to(ripple, {
      scale: 2,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      onComplete: () => ripple.remove()
    });
  }
};

// Spring physics presets for GSAP
export const springPresets = {
  gentle: { stiffness: 120, damping: 14 },
  wobbly: { stiffness: 180, damping: 12 },
  stiff: { stiffness: 210, damping: 20 },
  slow: { stiffness: 280, damping: 60 }
};

// Duration scale
export const durationScale = {
  instant: 0.1,
  fast: 0.15,
  quick: 0.2,
  normal: 0.3,
  slow: 0.4,
  slower: 0.5,
  slowest: 0.7,
  cinematic: 1.0
};

// Easing scale
export const easingScale = {
  out: "power3.out",
  in: "power3.in",
  inOut: "power3.inOut",
  spring: "back.out(1.7)",
  bounce: "elastic.out(1, 0.3)"
};