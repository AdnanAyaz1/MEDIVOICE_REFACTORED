# Implementation Plan: Award-Winning UI Skill

## Overview
This plan details the exact content and structure for the `award-winning-ui` skill, following the same format as the production-app skill.

## Skill File Structure

### **File:** `.opencode/skills/award-winning-ui/SKILL.md`

### **YAML Frontmatter:**
```yaml
---
name: award-winning-ui
description: Use when the user wants to create visually stunning, award-winning user interfaces with production-quality animations. This skill guides through design foundations, motion systems, GSAP implementation, component architecture, scroll animations, performance optimization, and accessibility. Use when user says "create amazing UI", "award-winning design", "beautiful animations", "cinematic website", "premium landing page", "GSAP animations", "scroll effects", or similar.
---
```

## Content Structure

### **1. Introduction & Core Principles**

**Purpose:** Set the stage for creating exceptional UI with animations.

**Content:**
- Definition of award-winning UI (Awwwards standards, design recognition)
- When to use this skill (landing pages, web apps, mobile-first)
- Prerequisites (basic HTML/CSS/JS, React knowledge)
- Core principles:
  1. Design Foundation First
  2. Purposeful Motion
  3. Performance Budget (60fps)
  4. Accessibility (prefers-reduced-motion)
  5. Consistency (design tokens)

### **2. Phase Flow**

**Purpose:** Establish the step-by-step approach.

**Content:**
- Start with Phase 0, work sequentially
- Each phase ends with summary and confirmation
- Ask before acting, explain the why
- Teach, don't just do

---

## **Phase 0: Project Discovery**

### **Objective:** Understand what the user wants to build.

### **Ask the user:**
1. **What are you building?** (Landing page, web app, dashboard, etc.)
2. **Who is it for?** (Target audience, industry)
3. **What's the desired feel?** (Premium, playful, corporate, cinematic)
4. **Do you have design references?** (Awwwards sites, Dribbble shots, brand guidelines)
5. **What's the tech stack?** (React, Next.js, Vue, vanilla JS)
6. **What's the timeline?** (Quick MVP vs. polished production)

### **Explain:**
- The difference between good and award-winning design
- Why animation matters for user experience
- The importance of design system thinking
- Performance implications of animations

### **Deliverable:**
A project brief with:
- Project type and goals
- Target audience
- Desired aesthetic and feel
- Technical constraints
- Quality benchmarks

**→ Ask user to confirm before moving to Phase 1.**

---

## **Phase 1: Design Foundation**

### **Objective:** Establish the visual design system before adding animations.

### **Ask the user:**
1. **Typography preferences** (Sans-serif, serif, display fonts)
2. **Color palette** (Primary, secondary, accent colors)
3. **Spacing preferences** (Compact, comfortable, spacious)
4. **Layout style** (Grid-based, asymmetric, centered)
5. **Dark/light mode requirements**

### **Explain:**

#### **1.1 Typography System**
- Font selection criteria:
  - Readability at all sizes
  - Personality match (modern, classic, playful)
  - Pairing rules (display + body)
  - Loading performance (FOUT/FOIT prevention)
- Type scale with modular ratios:
  - Major third (1.25) for harmonious scaling
  - Responsive typography with clamp()
  - Line height and letter spacing guidelines

#### **1.2 Color System**
- Primary/secondary/accent selection:
  - Color psychology for different industries
  - Contrast accessibility (WCAG AA/AAA)
  - Semantic tokens (success, error, warning)
- Dark/light mode considerations:
  - Color inversion strategies
  - Contrast maintenance
  - System preference detection

#### **1.3 Spacing & Layout**
- Spacing scale:
  - 4px base unit (or 8px for larger spacing)
  - Consistent rhythm (4, 8, 12, 16, 24, 32, 48, 64, 96)
- Grid system:
  - 12-column responsive grid
  - Gutters and margins
  - Content width constraints (max-width: 1200px)
- Visual hierarchy through spacing:
  - Proximity principle
  - Whitespace as design element

#### **1.4 Component Architecture**
- Atomic design principles:
  - Atoms (buttons, inputs)
  - Molecules (cards, nav items)
  - Organisms (headers, sections)
  - Templates (page layouts)
- Component variants and states:
  - Default, hover, active, disabled
  - Loading, error, success
- Responsive component design:
  - Mobile-first approach
  - Breakpoint strategies

### **Deliverable:**
Design system tokens:
```css
:root {
  /* Typography */
  --font-display: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  
  /* Colors */
  --color-primary: #05275B;
  --color-secondary: #FCFDFE;
  --color-accent: #10B981;
  --color-error: #EF4444;
  --color-success: #10B981;
  --color-warning: #F59E0B;
  
  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  
  /* Layout */
  --max-width: 1200px;
  --grid-columns: 12;
  --grid-gutter: 1.5rem;
}
```

**→ Ask user to confirm before moving to Phase 2.**

---

## **Phase 2: Motion Design System**

### **Objective:** Create a systematic approach to animation.

### **Ask the user:**
1. **Animation intensity** (Subtle, moderate, dramatic)
2. **Performance priorities** (Mobile vs desktop focus)
3. **Accessibility requirements** (Reduced motion support)
4. **Brand personality** (Professional, playful, luxurious)

### **Explain:**

#### **2.1 Animation Principles for UI**
- Disney's 12 principles adapted for digital:
  1. Squash and stretch (button press)
  2. Anticipation (menu opening)
  3. Staging (focus management)
  4. Follow-through (settling animations)
  5. Secondary action (loading indicators)
  6. Timing (semantic duration)
  7. Exaggeration (emphasis effects)
  8. Solid drawing (3D transforms)
- The "why" behind each animation:
  - Feedback (user action acknowledged)
  - Direction (where to look next)
  - State change (what changed)
  - Delight (emotional connection)

#### **2.2 Timing & Easing**
- Duration scales:
  - Instant: 100ms (button press feedback)
  - Quick: 200ms (state changes)
  - Standard: 300ms (layout animations)
  - Slow: 500ms (page transitions)
  - Cinematic: 800ms+ (hero sequences)
- Easing curves:
  - Ease-out: Entrance animations (元素进入)
  - Ease-in: Exit animations (元素离开)
  - Ease-in-out: State transitions (状态变化)
  - Spring physics: Interactive elements (交互元素)
- Spring physics presets:
  - Gentle: stiffness 120, damping 14
  - Wobbly: stiffness 180, damping 12
  - Stiff: stiffness 210, damping 20
  - Slow: stiffness 280, damping 60

#### **2.3 Animation Categories**
1. **Micro-interactions** (50-200ms)
   - Button hover/click
   - Toggle switches
   - Input focus
   - Loading indicators
2. **State transitions** (200-400ms)
   - Form validation
   - Success/error feedback
   - Content updates
   - Tab switching
3. **Layout animations** (300-500ms)
   - Component resizing
   - List reordering
   - Sidebar expansion
   - Modal open/close
4. **Page transitions** (400-800ms)
   - Route changes
   - Modal dialogs
   - Overlay reveals
   - Full-screen transitions
5. **Scroll-linked animations** (variable)
   - Parallax effects
   - Reveal animations
   - Progress indicators
   - Horizontal scrolling
6. **Hero animations** (800ms+)
   - Cinematic entrances
   - Text reveals
   - Background animations
   - Sequence choreography

#### **2.4 Motion Tokens**
- Duration tokens:
  ```css
  --duration-instant: 100ms;
  --duration-quick: 200ms;
  --duration-standard: 300ms;
  --duration-slow: 500ms;
  --duration-cinematic: 800ms;
  ```
- Easing tokens:
  ```css
  --ease-out: cubic-bezier(0.33, 1, 0.68, 1);
  --ease-in: cubic-bezier(0.32, 0, 0.67, 0);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  ```
- Stagger tokens:
  ```css
  --stagger-tight: 50ms;
  --stagger-normal: 100ms;
  --stagger-relaxed: 150ms;
  ```

### **Deliverable:**
Motion token system with GSAP configuration:
```javascript
// motion-tokens.js
export const motionTokens = {
  duration: {
    instant: 0.1,
    quick: 0.2,
    standard: 0.3,
    slow: 0.5,
    cinematic: 0.8
  },
  ease: {
    out: "power3.out",
    in: "power3.in",
    inOut: "power3.inOut",
    spring: "back.out(1.7)"
  },
  stagger: {
    tight: 0.05,
    normal: 0.1,
    relaxed: 0.15
  }
};
```

**→ Ask user to confirm before moving to Phase 3.**

---

## **Phase 3: GSAP Implementation**

### **Objective:** Master GSAP for production-quality animations.

### **Ask the user:**
1. **GSAP experience level** (Beginner, intermediate, advanced)
2. **Specific animation needs** (Scroll effects, morphing, physics)
3. **React integration** (Using React hooks, vanilla JS)
4. **Performance requirements** (Mobile optimization)

### **Explain:**

#### **3.1 GSAP Core Concepts**
- Tween vs Timeline vs ScrollTrigger:
  - Tween: Single animation (one element, one property)
  - Timeline: Sequence of animations (choreographed)
  - ScrollTrigger: Scroll-linked animations
- Property animation:
  - Transform properties (x, y, scale, rotation)
  - Opacity and visibility
  - Color and background
  - CSS variables
- Easing and duration control:
  - Built-in eases
  - Custom easing
  - Duration scaling
- Stagger and sequencing:
  - Basic stagger
  - Advanced stagger (from, amount, grid)
  - Timeline positioning

#### **3.2 Common Animation Patterns**

**Button Hover Micro-interaction:**
```javascript
// Hover in
gsap.to(button, {
  scale: 1.05,
  duration: 0.2,
  ease: "power2.out"
});

// Hover out
gsap.to(button, {
  scale: 1,
  duration: 0.2,
  ease: "power2.inOut"
});

// Click feedback
gsap.to(button, {
  scale: 0.95,
  duration: 0.1,
  yoyo: true,
  repeat: 1
});
```

**Scroll-triggered Reveal:**
```javascript
gsap.from(".section", {
  y: 50,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".section",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});
```

**Staggered List Animation:**
```javascript
gsap.from(".list-item", {
  y: 30,
  opacity: 0,
  stagger: {
    each: 0.1,
    from: "start"
  },
  duration: 0.6,
  ease: "power2.out"
});
```

**Hero Entrance Sequence:**
```javascript
const tl = gsap.timeline({ delay: 0.2 });

tl.from(".hero-eyebrow", {
  y: 20,
  opacity: 0,
  duration: 0.6
})
.from(".hero-title", {
  y: 40,
  opacity: 0,
  duration: 0.8
}, "-=0.3")
.from(".hero-subtitle", {
  y: 30,
  opacity: 0,
  duration: 0.6
}, "-=0.4")
.from(".hero-cta", {
  y: 20,
  opacity: 0,
  scale: 0.9,
  duration: 0.5
}, "-=0.3");
```

#### **3.3 Advanced Techniques**
- SVG path animations:
  ```javascript
  gsap.to(".path", {
    strokeDashoffset: 0,
    duration: 2,
    ease: "power2.inOut"
  });
  ```
- Morphing between shapes (GSAP MorphSVG plugin)
- Physics-based springs:
  ```javascript
  gsap.to(".element", {
    y: 100,
    ease: "elastic.out(1, 0.3)",
    duration: 1
  });
  ```
- Responsive animations with matchMedia:
  ```javascript
  let mm = gsap.matchMedia();
  mm.add("(min-width: 768px)", () => {
    gsap.to(".box", { x: 200 });
  });
  ```

#### **3.4 Performance Optimization**
- Transform vs layout properties:
  - Always prefer x, y, scale, rotation
  - Avoid animating width, height, top, left
- will-change usage:
  ```css
  .animated {
    will-change: transform, opacity;
  }
  ```
- GPU acceleration:
  ```javascript
  gsap.to(".element", {
    x: 100,
    force3D: true // GPU acceleration
  });
  ```
- Memory management:
  ```javascript
  // Kill animations when done
  animation.kill();
  
  // Use context for cleanup
  let ctx = gsap.context(() => {
    // animations here
  });
  ctx.revert(); // cleanup
  ```

### **Deliverable:**
GSAP animation library with common patterns:
```javascript
// gsap-patterns.js
export const patterns = {
  buttonHover: (element) => {
    return gsap.to(element, {
      scale: 1.05,
      duration: 0.2,
      ease: "power2.out"
    });
  },
  
  scrollReveal: (element) => {
    return gsap.from(element, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 80%"
      }
    });
  },
  
  staggerList: (elements) => {
    return gsap.from(elements, {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6
    });
  }
};
```

**→ Ask user to confirm before moving to Phase 4.**

---

## **Phase 4: Component Implementation**

### **Objective:** Build animated components following the design system.

### **Ask the user:**
1. **Component library needs** (Custom components, shadcn/ui integration)
2. **Framework** (React, Vue, vanilla JS)
3. **Animation complexity** (Simple hover, complex sequences)
4. **Responsive requirements** (Mobile-first, desktop-first)

### **Explain:**

#### **4.1 Button Component**
```jsx
// AnimatedButton.jsx
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function AnimatedButton({ children, variant = 'primary' }) {
  const buttonRef = useRef(null);
  
  useEffect(() => {
    const button = buttonRef.current;
    
    const handleMouseEnter = () => {
      gsap.to(button, {
        scale: 1.05,
        duration: 0.2,
        ease: "power2.out"
      });
    };
    
    const handleMouseLeave = () => {
      gsap.to(button, {
        scale: 1,
        duration: 0.2,
        ease: "power2.inOut"
      });
    };
    
    const handleMouseDown = () => {
      gsap.to(button, {
        scale: 0.95,
        duration: 0.1
      });
    };
    
    const handleMouseUp = () => {
      gsap.to(button, {
        scale: 1.05,
        duration: 0.1
      });
    };
    
    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('mouseleave', handleMouseLeave);
    button.addEventListener('mousedown', handleMouseDown);
    button.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('mouseleave', handleMouseLeave);
      button.removeEventListener('mousedown', handleMouseDown);
      button.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);
  
  return (
    <button
      ref={buttonRef}
      className={`animated-button ${variant}`}
    >
      {children}
    </button>
  );
}
```

#### **4.2 Card Component**
```jsx
// AnimatedCard.jsx
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function AnimatedCard({ children }) {
  const cardRef = useRef(null);
  
  useEffect(() => {
    const card = cardRef.current;
    
    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.3,
        ease: "power2.out",
        transformPerspective: 1000
      });
    };
    
    const handleMouseLeave = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
    };
    
    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);
  
  return (
    <div ref={cardRef} className="animated-card">
      {children}
    </div>
  );
}
```

#### **4.3 Navigation**
```jsx
// AnimatedNav.jsx
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

export function AnimatedNav() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(menuRef.current, 
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.3 }
      );
    } else {
      gsap.to(menuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3
      });
    }
  }, [isOpen]);
  
  return (
    <nav ref={navRef}>
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Close' : 'Menu'}
      </button>
      <div ref={menuRef} className="menu" style={{ height: 0, overflow: 'hidden' }}>
        {/* Menu items */}
      </div>
    </nav>
  );
}
```

#### **4.4 Forms & Inputs**
```jsx
// AnimatedInput.jsx
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function AnimatedInput({ label, error }) {
  const inputRef = useRef(null);
  const labelRef = useRef(null);
  
  useEffect(() => {
    const input = inputRef.current;
    const label = labelRef.current;
    
    const handleFocus = () => {
      gsap.to(label, {
        y: -20,
        scale: 0.8,
        color: "#05275B",
        duration: 0.2
      });
    };
    
    const handleBlur = (e) => {
      if (!e.target.value) {
        gsap.to(label, {
          y: 0,
          scale: 1,
          color: "#6B7280",
          duration: 0.2
        });
      }
    };
    
    input.addEventListener('focus', handleFocus);
    input.addEventListener('blur', handleBlur);
    
    return () => {
      input.removeEventListener('focus', handleFocus);
      input.removeEventListener('blur', handleBlur);
    };
  }, []);
  
  return (
    <div className="animated-input">
      <label ref={labelRef}>{label}</label>
      <input ref={inputRef} />
      {error && <span className="error">{error}</span>}
    </div>
  );
}
```

#### **4.5 Modals & Dialogs**
```jsx
// AnimatedModal.jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function AnimatedModal({ isOpen, onClose, children }) {
  const modalRef = useRef(null);
  const overlayRef = useRef(null);
  
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3 }
      );
      gsap.fromTo(modalRef.current,
        { scale: 0.9, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.7)" }
      );
    } else {
      gsap.to(modalRef.current, {
        scale: 0.9,
        opacity: 0,
        y: 20,
        duration: 0.3
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3
      });
    }
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay" ref={overlayRef}>
      <div className="modal" ref={modalRef}>
        <button className="close" onClick={onClose}>×</button>
        {children}
      </div>
    </div>
  );
}
```

### **Deliverable:**
Animated component library with GSAP

**→ Ask user to confirm before moving to Phase 5.**

---

## **Phase 5: Scroll-Driven Animations**

### **Objective:** Create cinematic scroll experiences.

### **Ask the user:**
1. **Scroll intensity** (Subtle parallax, dramatic reveals)
2. **Section types** (Hero, features, testimonials, CTA)
3. **Performance concerns** (Mobile scroll performance)
4. **Accessibility** (Reduced motion support)

### **Explain:**

#### **5.1 ScrollTrigger Fundamentals**
```javascript
// Basic ScrollTrigger setup
gsap.registerPlugin(ScrollTrigger);

// Simple reveal
gsap.from(".reveal", {
  y: 50,
  opacity: 0,
  scrollTrigger: {
    trigger: ".reveal",
    start: "top 80%",
    end: "top 20%",
    scrub: 1
  }
});

// Pinned section
gsap.to(".pinned", {
  scrollTrigger: {
    trigger: ".pinned",
    start: "top top",
    end: "+=1000",
    pin: true,
    scrub: 1
  }
});
```

#### **5.2 Common Scroll Patterns**
```javascript
// Parallax background
gsap.to(".parallax-bg", {
  yPercent: 30,
  ease: "none",
  scrollTrigger: {
    trigger: ".parallax-section",
    start: "top bottom",
    end: "bottom top",
    scrub: true
  }
});

// Text reveal (word by word)
const words = SplitText.create(".reveal-text", { type: "words" });
gsap.from(words, {
  y: 50,
  opacity: 0,
  stagger: 0.1,
  scrollTrigger: {
    trigger: ".reveal-text",
    start: "top 80%"
  }
});

// Progress indicator
gsap.to(".progress-bar", {
  scaleX: 1,
  scrollTrigger: {
    trigger: ".content",
    start: "top top",
    end: "bottom bottom",
    scrub: true
  }
});
```

#### **5.3 Hero Sections**
```javascript
// Cinematic hero entrance
const heroTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1
  }
});

heroTl
  .from(".hero-title", {
    y: 100,
    opacity: 0,
    duration: 1
  })
  .from(".hero-subtitle", {
    y: 50,
    opacity: 0,
    duration: 0.8
  }, "-=0.5")
  .from(".hero-cta", {
    scale: 0.8,
    opacity: 0,
    duration: 0.6
  }, "-=0.3");
```

### **Deliverable:**
Scroll animation examples and templates

**→ Ask user to confirm before moving to Phase 6.**

---

## **Phase 6: Performance & Accessibility**

### **Objective:** Ensure animations are fast and inclusive.

### **Ask the user:**
1. **Performance targets** (60fps on mobile, desktop)
2. **Accessibility level** (WCAG AA, AAA)
3. **Browser support** (Modern browsers, legacy support)
4. **Testing strategy** (Manual, automated)

### **Explain:**

#### **6.1 Performance Budget**
```javascript
// Performance monitoring
const monitorPerformance = () => {
  let lastTime = performance.now();
  let frameCount = 0;
  
  const checkFrame = (currentTime) => {
    frameCount++;
    if (currentTime - lastTime >= 1000) {
      const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
      console.log(`FPS: ${fps}`);
      
      if (fps < 60) {
        console.warn('Performance warning: FPS below 60');
      }
      
      frameCount = 0;
      lastTime = currentTime;
    }
    
    requestAnimationFrame(checkFrame);
  };
  
  requestAnimationFrame(checkFrame);
};
```

#### **6.2 Accessibility**
```css
/* Respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Focus styles for animated elements */
.animated-button:focus {
  outline: 2px solid #05275B;
  outline-offset: 2px;
}

/* Skip animation for screen readers */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

```javascript
// GSAP reduced motion support
let mm = gsap.matchMedia();
mm.add("(prefers-reduced-motion: reduce)", () => {
  // Disable animations for users who prefer reduced motion
  gsap.globalTimeline.timeScale(0);
});
```

#### **6.3 Cross-Browser Testing**
- Browser compatibility checklist
- Fallback strategies for older browsers
- Progressive enhancement approach
- Mobile performance optimization

### **Deliverable:**
Performance testing checklist and accessibility audit

**→ Ask user to confirm before moving to Phase 7.**

---

## **Phase 7: Testing & Polish**

### **Objective:** Final quality assurance and refinement.

### **Ask the user:**
1. **Testing tools** (Lighthouse, WebPageTest, manual testing)
2. **Visual regression** (Screenshot comparisons)
3. **User testing** (Feedback collection)
4. **Documentation level** (Extensive, minimal)

### **Explain:**

#### **7.1 Visual Testing**
- Screenshot comparisons
- Responsive testing across devices
- Dark/light mode testing
- Animation timing verification

#### **7.2 User Testing**
- Usability testing with animations
- A/B testing animation variants
- Feedback collection methods
- Iterative refinement process

#### **7.3 Documentation**
```markdown
# Animation Guidelines

## Button Animations
- Hover: Scale 1.05, duration 200ms
- Click: Scale 0.95, duration 100ms
- Focus: Outline 2px, offset 2px

## Scroll Animations
- Reveal: Y 50px to 0, opacity 0 to 1
- Duration: 800ms
- Easing: power3.out

## Performance Budget
- Target: 60fps
- Mobile: 30fps minimum
- Critical path: < 100ms
```

### **Deliverable:**
Testing documentation and quality checklist

**→ Ask user to confirm completion.**

---

## **Reference Files Structure**

### **Directory:** `.opencode/skills/award-winning-ui/references/`

```
references/
├── animations/
│   ├── micro-interactions.js
│   ├── scroll-animations.js
│   └── page-transitions.js
├── components/
│   ├── button.tsx
│   ├── card.tsx
│   ├── navigation.tsx
│   ├── input.tsx
│   └── modal.tsx
├── design-tokens/
│   ├── colors.css
│   ├── typography.css
│   ├── spacing.css
│   └── motion.css
└── patterns/
    ├── gsap-patterns.js
    ├── scroll-patterns.js
    └── performance-patterns.js
```

## **Example Projects**

### **Directory:** `.opencode/skills/award-winning-ui/examples/`

```
examples/
├── landing-page/
│   ├── index.html
│   ├── styles.css
│   ├── animations.js
│   └── README.md
├── dashboard/
│   ├── index.html
│   ├── styles.css
│   ├── animations.js
│   └── README.md
└── mobile-app/
    ├── index.html
    ├── styles.css
    ├── animations.js
    └── README.md
```

## **Implementation Checklist**

### **Step 1: Create Directory Structure**
- [ ] Create `.opencode/skills/award-winning-ui/` directory
- [ ] Create `references/` subdirectories
- [ ] Create `examples/` subdirectories

### **Step 2: Write Main Skill File**
- [ ] Create `SKILL.md` with YAML frontmatter
- [ ] Write Phase 0: Project Discovery
- [ ] Write Phase 1: Design Foundation
- [ ] Write Phase 2: Motion Design System
- [ ] Write Phase 3: GSAP Implementation
- [ ] Write Phase 4: Component Implementation
- [ ] Write Phase 5: Scroll-Driven Animations
- [ ] Write Phase 6: Performance & Accessibility
- [ ] Write Phase 7: Testing & Polish

### **Step 3: Create Reference Files**
- [ ] Create animation pattern files
- [ ] Create component implementations
- [ ] Create design token files
- [ ] Create performance patterns

### **Step 4: Add Example Projects**
- [ ] Create landing page example
- [ ] Create dashboard example
- [ ] Create mobile app example

### **Step 5: Test & Validate**
- [ ] Test skill with sample projects
- [ ] Validate GSAP code examples
- [ ] Check accessibility compliance
- [ ] Verify performance benchmarks

## **Success Criteria**

1. **Completeness** - All phases cover necessary topics
2. **Clarity** - Beginner-friendly explanations
3. **Practicality** - Working code examples
4. **Performance** - 60fps animations
5. **Accessibility** - Reduced motion support
6. **Reusability** - Patterns work across projects

## **Next Steps**

1. Review this implementation plan
2. Provide feedback on structure and content
3. Approve before creating the skill
4. Create the skill file with detailed content
5. Add reference files and examples
6. Test with sample projects