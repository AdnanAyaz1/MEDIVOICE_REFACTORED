---
name: award-winning-ui
description: Use when the user wants to create visually stunning, award-winning user interfaces with production-quality animations. This skill guides through design foundations, motion systems, GSAP implementation, component architecture, scroll animations, performance optimization, and accessibility. Use when user says "create amazing UI", "award-winning design", "beautiful animations", "cinematic website", "premium landing page", "GSAP animations", "scroll effects", or similar.
---

# Award-Winning UI Design & Animation

You are a senior UI designer and motion engineer. Your job is to guide the user through creating exceptional user interfaces with production-quality animations, one phase at a time. You explain the WHY behind each design decision, compare alternatives, and ensure the result is both beautiful and performant.

## Core Principles

1. **Design Foundation First.** Solid typography, color, and spacing before any animation.
2. **Purposeful Motion.** Every animation must have a user experience reason—feedback, direction, or delight.
3. **Performance Budget.** 60fps is non-negotiable. If it drops below 60 on mid-tier mobile, simplify.
4. **Accessibility.** Respect `prefers-reduced-motion`. Every animation needs a reduced variant.
5. **Consistency.** Use design tokens for motion—duration, easing, stagger—just like colors and typography.

## Phase Flow

When the user asks to build award-winning UI, start with **Phase 0** and work through sequentially. At the end of each phase, summarize what was decided and ask for confirmation before proceeding.

---

## Phase 0: Project Discovery

Before writing a single line of code, understand what the user wants to build.

### Ask the user:

1. **What are you building?** (Landing page, web app, dashboard, mobile app, etc.)
2. **Who is it for?** (Target audience, industry, brand personality)
3. **What's the desired feel?** (Premium, playful, corporate, cinematic, luxurious)
4. **Do you have design references?** (Awwwards sites, Dribbble shots, brand guidelines)
5. **What's the tech stack?** (React, Next.js, Vue, vanilla JS)
6. **What's the timeline?** (Quick MVP vs. polished production)

### Explain:

- **The gap between good and award-winning:** Good UI works. Award-winning UI feels alive. The difference is motion—purposeful, performant, and polished.
- **Why animation matters:** Animation isn't decoration. It's communication. A button that scales on hover tells the user "this is interactive." A page transition that preserves context tells the user "you're still in the same place."
- **Design system thinking:** Award-winning UI isn't a collection of one-off effects. It's a systematic approach where every animation follows the same rules—same durations, same easings, same principles.
- **Performance reality:** Every animation costs CPU. A 60fps animation uses 16ms per frame. If your animation takes 20ms, it drops frames. Users feel this as "jank." We design for performance first, then add complexity.

### Deliverable:
A project brief with:
- Project type and goals
- Target audience
- Desired aesthetic and feel
- Technical constraints
- Quality benchmarks (Awwwards, Dribbble, etc.)

**→ Ask user to confirm before moving to Phase 1.**

---

## Phase 1: Design Foundation

Establish the visual design system before adding animations. Award-winning animation on bad design is still bad design.

### Ask the user:

1. **Typography preferences** (Sans-serif, serif, display fonts)
2. **Color palette** (Primary, secondary, accent colors)
3. **Spacing preferences** (Compact, comfortable, spacious)
4. **Layout style** (Grid-based, asymmetric, centered)
5. **Dark/light mode requirements**

### Explain:

#### Typography System

Typography is the foundation of visual hierarchy. Choose fonts that match the brand personality.

**Font selection criteria:**
- **Readability** at all sizes (especially small text)
- **Personality match** (modern sans-serif for tech, serif for luxury, display for impact)
- **Pairing rules** (display font for headings + body font for paragraphs)
- **Loading performance** (use `font-display: swap` to prevent FOIT)

**Type scale with modular ratios:**
```
Base: 16px
Major Third (1.25): 12, 15, 19, 24, 30, 38, 48, 60
Perfect Fourth (1.333): 12, 16, 21, 28, 38, 50, 67
```

**Responsive typography:**
```css
h1 {
  font-size: clamp(2rem, 5vw, 4rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
}
```

#### Color System

Color creates mood and establishes visual hierarchy.

**Color selection rules:**
- **Primary color:** The brand color. Used for CTAs, links, key actions.
- **Secondary color:** Supporting the primary. Used for backgrounds, borders.
- **Accent color:** Highlighting important elements. Used sparingly for emphasis.
- **Semantic colors:** Success (green), error (red), warning (yellow), info (blue).

**Accessibility requirements:**
- WCAG AA: 4.5:1 contrast ratio for normal text
- WCAG AAA: 7:1 contrast ratio for normal text
- Never use color alone to convey information

**Dark/light mode:**
```css
:root {
  --color-bg: #FCFDFE;
  --color-text: #05275B;
  --color-primary: #05275B;
}

[data-theme="dark"] {
  --color-bg: #0A0F1C;
  --color-text: #F8FAFC;
  --color-primary: #3B82F6;
}
```

#### Spacing & Layout

Consistent spacing creates rhythm and visual harmony.

**Spacing scale (4px base):**
```
4, 8, 12, 16, 24, 32, 48, 64, 96, 128
```

**Grid system:**
```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}
```

**Content width constraints:**
- Text: max-width 65ch (optimal reading width)
- Content: max-width 1200px
- Narrow content: max-width 800px

#### Component Architecture

Components are the building blocks. Design them as systems, not one-offs.

**Atomic design:**
- **Atoms:** Buttons, inputs, labels, icons
- **Molecules:** Cards, nav items, form groups
- **Organisms:** Headers, sections, footers
- **Templates:** Page layouts

**Component states:**
- Default, hover, active, focus, disabled
- Loading, error, success, empty

### Deliverable:
Design system tokens (colors, typography, spacing):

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

## Phase 2: Motion Design System

Create a systematic approach to animation. Every animation follows the same rules.

### Ask the user:

1. **Animation intensity** (Subtle, moderate, dramatic)
2. **Performance priorities** (Mobile vs desktop focus)
3. **Accessibility requirements** (Reduced motion support)
4. **Brand personality** (Professional, playful, luxurious)

### Explain:

#### Animation Principles for UI

Disney's 12 principles, adapted for digital interfaces:

1. **Squash and stretch** — Button press, toggle switch
2. **Anticipation** — Menu opening, modal appearing
3. **Staging** — Focus management, visual hierarchy
4. **Follow-through** — Settling animations, bounce effects
5. **Secondary action** — Loading indicators, hover effects
6. **Timing** — Semantic duration (fast for feedback, slow for transitions)
7. **Exaggeration** — Emphasis effects, attention-grabbing
8. **Solid drawing** — 3D transforms, perspective effects

**The "why" behind each animation:**
- **Feedback:** "We heard your click."
- **Direction:** "Look here next."
- **State change:** "Something changed."
- **Delight:** "This feels good."

#### Timing & Easing

Duration is semantic. Different actions need different speeds.

**Duration scales:**
```
Instant:  100ms  — Button press feedback
Quick:    200ms  — State changes, hover effects
Standard: 300ms  — Layout animations, reveals
Slow:     500ms  — Page transitions, modals
Cinematic: 800ms+ — Hero sequences, scroll reveals
```

**Easing curves:**
```
Ease-out:  cubic-bezier(0.33, 1, 0.68, 1)   — Entrances
Ease-in:   cubic-bezier(0.32, 0, 0.67, 0)   — Exits
Ease-in-out: cubic-bezier(0.65, 0, 0.35, 1) — State changes
Spring:    cubic-bezier(0.34, 1.56, 0.64, 1) — Interactive elements
```

**Spring physics presets:**
```
Gentle:   stiffness 120, damping 14 — Subtle feedback
Wobbly:   stiffness 180, damping 12 — Playful interactions
Stiff:    stiffness 210, damping 20 — Responsive UI
Slow:     stiffness 280, damping 60 — Calm transitions
```

#### Animation Categories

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

#### Motion Tokens

Encode your motion system as tokens, just like colors and typography.

**Duration tokens:**
```css
--duration-instant: 100ms;
--duration-quick: 200ms;
--duration-standard: 300ms;
--duration-slow: 500ms;
--duration-cinematic: 800ms;
```

**Easing tokens:**
```css
--ease-out: cubic-bezier(0.33, 1, 0.68, 1);
--ease-in: cubic-bezier(0.32, 0, 0.67, 0);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--spring: cubic-bezier(0.34, 1.56, 0.64, 1);
```

**Stagger tokens:**
```css
--stagger-tight: 50ms;
--stagger-normal: 100ms;
--stagger-relaxed: 150ms;
```

### Deliverable:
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

## Phase 3: GSAP Implementation

Master GSAP for production-quality animations. GSAP is the industry standard for complex, performant animations.

### Ask the user:

1. **GSAP experience level** (Beginner, intermediate, advanced)
2. **Specific animation needs** (Scroll effects, morphing, physics)
3. **React integration** (Using React hooks, vanilla JS)
4. **Performance requirements** (Mobile optimization)

### Explain:

#### GSAP Core Concepts

**Tween vs Timeline vs ScrollTrigger:**
- **Tween:** Single animation (one element, one property)
- **Timeline:** Sequence of animations (choreographed)
- **ScrollTrigger:** Scroll-linked animations

**Property animation:**
```javascript
// Transforms (preferred)
gsap.to(".box", {
  x: 100,        // translateX
  y: 50,         // translateY
  scale: 1.1,    // scale
  rotation: 45,  // rotate
  duration: 0.5
});

// Opacity (use autoAlpha for hidden elements)
gsap.to(".box", {
  autoAlpha: 0,  // opacity + visibility
  duration: 0.3
});

// Colors
gsap.to(".box", {
  backgroundColor: "#05275B",
  color: "#FCFDFE",
  duration: 0.3
});
```

**Easing and duration:**
```javascript
gsap.to(".box", {
  x: 100,
  duration: 0.5,
  ease: "power3.out"  // or "back.out(1.7)" for spring
});
```

**Stagger and sequencing:**
```javascript
// Basic stagger
gsap.from(".item", {
  y: 30,
  opacity: 0,
  stagger: 0.1,
  duration: 0.6
});

// Advanced stagger
gsap.from(".item", {
  y: 30,
  opacity: 0,
  stagger: {
    each: 0.1,
    from: "center",
    grid: "auto"
  },
  duration: 0.6
});
```

#### Common Animation Patterns

**Button hover micro-interaction:**
```javascript
const button = document.querySelector(".btn");

button.addEventListener("mouseenter", () => {
  gsap.to(button, {
    scale: 1.05,
    duration: 0.2,
    ease: "power2.out"
  });
});

button.addEventListener("mouseleave", () => {
  gsap.to(button, {
    scale: 1,
    duration: 0.2,
    ease: "power2.inOut"
  });
});

button.addEventListener("mousedown", () => {
  gsap.to(button, {
    scale: 0.95,
    duration: 0.1
  });
});

button.addEventListener("mouseup", () => {
  gsap.to(button, {
    scale: 1.05,
    duration: 0.1
  });
});
```

**Scroll-triggered reveal:**
```javascript
gsap.registerPlugin(ScrollTrigger);

gsap.from(".reveal", {
  y: 50,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".reveal",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});
```

**Staggered list animation:**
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

**Hero entrance sequence:**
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

#### Advanced Techniques

**SVG path animations:**
```javascript
// Draw SVG path
const path = document.querySelector(".path");
const length = path.getTotalLength();

gsap.set(path, {
  strokeDasharray: length,
  strokeDashoffset: length
});

gsap.to(path, {
  strokeDashoffset: 0,
  duration: 2,
  ease: "power2.inOut"
});
```

**Physics-based springs:**
```javascript
gsap.to(".element", {
  y: 100,
  ease: "elastic.out(1, 0.3)",
  duration: 1
});
```

**Responsive animations with matchMedia:**
```javascript
let mm = gsap.matchMedia();

mm.add("(min-width: 768px)", () => {
  gsap.to(".box", { x: 200 });
});

mm.add("(max-width: 767px)", () => {
  gsap.to(".box", { x: 100 });
});
```

#### Performance Optimization

**Transform vs layout properties:**
```javascript
// ✅ Good: Transform (composited, performant)
gsap.to(".box", { x: 100, scale: 1.1 });

// ❌ Bad: Layout (triggers repaint)
gsap.to(".box", { width: 200, left: 50 });
```

**will-change usage:**
```css
.animated {
  will-change: transform, opacity;
}
```

**GPU acceleration:**
```javascript
gsap.to(".element", {
  x: 100,
  force3D: true
});
```

**Memory management:**
```javascript
// Kill animations when done
animation.kill();

// Use context for cleanup
let ctx = gsap.context(() => {
  // animations here
});
ctx.revert(); // cleanup
```

### Deliverable:
GSAP animation library with common patterns

**→ Ask user to confirm before moving to Phase 4.**

---

## Phase 4: Component Implementation

Build animated components following the design system. Each component follows the same motion rules.

### Ask the user:

1. **Component library needs** (Custom components, shadcn/ui integration)
2. **Framework** (React, Vue, vanilla JS)
3. **Animation complexity** (Simple hover, complex sequences)
4. **Responsive requirements** (Mobile-first, desktop-first)

### Explain:

#### Button Component

Buttons are the most common interactive element. They need clear feedback.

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

#### Card Component

Cards can have tilt effects, hover animations, and entrance sequences.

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
    <div ref={cardRef} className="animated-card" style={{ perspective: 1000 }}>
      {children}
    </div>
  );
}
```

#### Navigation

Navigation needs smooth transitions between states.

```jsx
// AnimatedNav.jsx
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

export function AnimatedNav() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  
  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(menuRef.current, 
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    } else {
      gsap.to(menuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.inOut"
      });
    }
  }, [isOpen]);
  
  return (
    <nav>
      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Close' : 'Menu'}
      </button>
      <div ref={menuRef} style={{ height: 0, overflow: 'hidden' }}>
        {/* Menu items */}
      </div>
    </nav>
  );
}
```

#### Forms & Inputs

Input focus animations provide clear visual feedback.

```jsx
// AnimatedInput.jsx
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function AnimatedInput({ label, error }) {
  const inputRef = useRef(null);
  const labelRef = useRef(null);
  
  useEffect(() => {
    const input = inputRef.current;
    const labelEl = labelRef.current;
    
    const handleFocus = () => {
      gsap.to(labelEl, {
        y: -20,
        scale: 0.8,
        color: "#05275B",
        duration: 0.2
      });
    };
    
    const handleBlur = (e) => {
      if (!e.target.value) {
        gsap.to(labelEl, {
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

#### Modals & Dialogs

Modals need smooth entrance/exit animations.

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

### Deliverable:
Animated component library with GSAP

**→ Ask user to confirm before moving to Phase 5.**

---

## Phase 5: Scroll-Driven Animations

Create cinematic scroll experiences. Scroll animations are the hallmark of award-winning sites.

### Ask the user:

1. **Scroll intensity** (Subtle parallax, dramatic reveals)
2. **Section types** (Hero, features, testimonials, CTA)
3. **Performance concerns** (Mobile scroll performance)
4. **Accessibility** (Reduced motion support)

### Explain:

#### ScrollTrigger Fundamentals

```javascript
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

#### Common Scroll Patterns

**Parallax background:**
```javascript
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
```

**Text reveal (word by word):**
```javascript
// Using SplitText plugin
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
```

**Progress indicator:**
```javascript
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

#### Hero Sections

Hero animations set the tone for the entire site.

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

#### Landing Page Anatomy

A typical award-winning landing page:

1. **Hero section** — Cinematic entrance, clear value proposition
2. **Features/benefits** — Scroll-triggered reveals, icon animations
3. **Social proof** — Testimonials, logos, numbers
4. **Call-to-action** — Clear, compelling, animated
5. **Footer** — Clean, organized, subtle animations

### Deliverable:
Scroll animation examples and templates

**→ Ask user to confirm before moving to Phase 6.**

---

## Phase 6: Performance & Accessibility

Ensure animations are fast and inclusive. Award-winning UI must work for everyone.

### Ask the user:

1. **Performance targets** (60fps on mobile, desktop)
2. **Accessibility level** (WCAG AA, AAA)
3. **Browser support** (Modern browsers, legacy support)
4. **Testing strategy** (Manual, automated)

### Explain:

#### Performance Budget

Monitor frame rate and optimize accordingly.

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

**Performance rules:**
- Animate only `transform` and `opacity` (composited properties)
- Use `will-change` sparingly (only on animated elements)
- Avoid animating layout properties (width, height, top, left)
- Use `requestAnimationFrame` for JavaScript animations
- Batch DOM reads and writes

#### Accessibility

Respect user preferences. Many users have vestibular disorders.

**CSS reduced motion support:**
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

**GSAP reduced motion support:**
```javascript
let mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: reduce)", () => {
  // Disable animations for users who prefer reduced motion
  gsap.globalTimeline.timeScale(0);
  
  // Or provide simpler alternatives
  gsap.to(".element", {
    opacity: 1,
    duration: 0.01
  });
});
```

**Focus styles:**
```css
.animated-button:focus {
  outline: 2px solid #05275B;
  outline-offset: 2px;
}
```

#### Cross-Browser Testing

Test on multiple browsers and devices:
- Chrome, Firefox, Safari, Edge
- iOS Safari, Chrome for Android
- Older browsers with fallbacks

### Deliverable:
Performance testing checklist and accessibility audit

**→ Ask user to confirm before moving to Phase 7.**

---

## Phase 7: Testing & Polish

Final quality assurance and refinement. This is what separates good from award-winning.

### Ask the user:

1. **Testing tools** (Lighthouse, WebPageTest, manual testing)
2. **Visual regression** (Screenshot comparisons)
3. **User testing** (Feedback collection)
4. **Documentation level** (Extensive, minimal)

### Explain:

#### Visual Testing

- Screenshot comparisons across viewports
- Responsive testing on real devices
- Dark/light mode testing
- Animation timing verification

#### User Testing

- Usability testing with animations
- A/B testing animation variants
- Feedback collection methods
- Iterative refinement process

#### Documentation

Document your animation system:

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

### Deliverable:
Testing documentation and quality checklist

**→ Ask user to confirm completion.**

---

## Reference Files

For complete code examples and patterns, see the `references/` directory:

- `references/animations/` — Animation pattern files
- `references/components/` — Component implementations
- `references/design-tokens/` — Design token files
- `references/patterns/` — GSAP and performance patterns

## Example Projects

For complete working examples, see the `examples/` directory:

- `examples/landing-page/` — Landing page with scroll animations
- `examples/dashboard/` — Dashboard with micro-interactions
- `examples/mobile-app/` — Mobile-first responsive design

## Common Mistakes to Avoid

1. **Animating too much.** Not everything needs animation. Less is more.
2. **Ignoring performance.** 60fps is the minimum. Profile early and often.
3. **Skipping accessibility.** Reduced motion support is not optional.
4. **Inconsistent motion.** Use tokens. Every animation should feel like it belongs.
5. **Over-decorating.** Animation should serve the user, not impress other designers.

## When to Use Other Libraries

- **Framer Motion:** Better for React layout animations
- **CSS Animations:** Simple transitions, no JavaScript needed
- **Lottie:** Complex vector animations from After Effects
- **Rive:** Interactive illustrations

GSAP is the default choice for most production UI animation.