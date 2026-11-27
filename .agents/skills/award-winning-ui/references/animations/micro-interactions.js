// Micro-interaction patterns for buttons, toggles, and inputs

import gsap from 'gsap';

// Button hover micro-interaction
export const buttonHover = {
  enter: (element) => {
    return gsap.to(element, {
      scale: 1.05,
      duration: 0.2,
      ease: "power2.out"
    });
  },
  leave: (element) => {
    return gsap.to(element, {
      scale: 1,
      duration: 0.2,
      ease: "power2.inOut"
    });
  },
  press: (element) => {
    return gsap.to(element, {
      scale: 0.95,
      duration: 0.1
    });
  },
  release: (element) => {
    return gsap.to(element, {
      scale: 1.05,
      duration: 0.1
    });
  }
};

// Toggle switch animation
export const toggleSwitch = {
  on: (track, thumb) => {
    const tl = gsap.timeline();
    tl.to(track, {
      backgroundColor: "#05275B",
      duration: 0.2
    })
    .to(thumb, {
      x: 20,
      duration: 0.2,
      ease: "power2.out"
    }, "<");
    return tl;
  },
  off: (track, thumb) => {
    const tl = gsap.timeline();
    tl.to(track, {
      backgroundColor: "#D1D5DB",
      duration: 0.2
    })
    .to(thumb, {
      x: 0,
      duration: 0.2,
      ease: "power2.out"
    }, "<");
    return tl;
  }
};

// Input focus animation
export const inputFocus = {
  focus: (input, label) => {
    const tl = gsap.timeline();
    tl.to(input, {
      borderColor: "#05275B",
      duration: 0.2
    })
    .to(label, {
      y: -20,
      scale: 0.8,
      color: "#05275B",
      duration: 0.2
    }, "<");
    return tl;
  },
  blur: (input, label, hasValue) => {
    const tl = gsap.timeline();
    tl.to(input, {
      borderColor: "#D1D5DB",
      duration: 0.2
    });
    if (!hasValue) {
      tl.to(label, {
        y: 0,
        scale: 1,
        color: "#6B7280",
        duration: 0.2
      }, "<");
    }
    return tl;
  }
};

// Loading spinner
export const loadingSpinner = (element) => {
  return gsap.to(element, {
    rotation: 360,
    duration: 1,
    ease: "none",
    repeat: -1
  });
};

// Ripple effect on click
export const rippleEffect = (element, x, y) => {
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
};