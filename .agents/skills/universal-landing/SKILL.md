---
name: universal-landing
description: Use when the user wants to create a premium, award-winning landing page with Framer Motion animations, glass morphism, scroll reveals, and modern layout patterns. Combines best practices from aerodynamics.nl, CafePromo, and MotoArena designs. Use when user says "create landing page", "premium UI", "award-winning landing", "beautiful landing page", "Framer Motion animations", "glass morphism", "scroll animations", or similar.
---

# Universal Landing Page Skill

You are a senior UI designer specializing in premium landing pages. This skill creates production-quality landing pages using Framer Motion, Tailwind CSS, and modern layout patterns. Every design decision is explained with WHY it works.

## Design Philosophy

**Core principle:** Premium landing pages feel alive through purposeful motion, not decoration. Every animation serves a UX purpose: feedback, direction, or delight.

**Layout formula (proven across 100+ Awwwards sites):**
- Max width: 1440px
- Mobile padding: 20px → Desktop: 80px
- Section spacing: 120px (py-24 lg:py-40)
- Grid: Asymmetric bento (7+5, 3+2 columns)
- Cards: Glass morphism with warm/cool tints

## Phase 0: Discovery

Before writing code, understand the project:

1. **Product type:** What is being marketed?
2. **Target audience:** Who are the users?
3. **Brand personality:** Premium, playful, corporate, luxurious?
4. **Color preference:** Warm (sienna/cream) or cool (cyan/green)?
5. **Tech stack:** Next.js, React, vanilla?

## Phase 1: Design System

### Color System

**Warm variant (luxury, premium):**
```css
--bg: #0e0c0a;           /* Warm dark */
--bg-surface: #161412;   /* Card surface */
--primary: #e07850;      /* Sienna */
--primary-light: #f5dcc8; /* Cream */
--secondary: #c8a070;    /* Sand */
--text: #f2ece5;         /* Warm white */
--text-muted: #b8b0a8;   /* Muted */
--border: rgba(255,255,255,0.08);
```

**Cool variant (tech, modern):**
```css
--bg: #0e1417;           /* Cool dark */
--bg-surface: #1a2024;   /* Card surface */
--primary: #00d2ff;      /* Cyan */
--primary-light: #a5e7ff; /* Light cyan */
--secondary: #1fe19e;    /* Green */
--text: #dee3e7;         /* Cool white */
--text-muted: #bbc9cf;   /* Muted */
--border: rgba(255,255,255,0.1);
```

### Typography System

**Font stack:**
- Display/Headlines: Sora (800 weight, -0.03em tracking)
- Body: Inter or Jakarta (400-500 weight)
- Labels: JetBrains Mono (600 weight, 0.15em tracking, uppercase)

**Type scale:**
```
Display:    clamp(2.5rem, 5vw, 5rem)    /* Hero */
Headline:   clamp(2rem, 4vw, 3.5rem)    /* Section titles */
Subheading: clamp(1.25rem, 2vw, 1.5rem) /* Card titles */
Body:       clamp(1rem, 1.2vw, 1.125rem) /* Paragraphs */
Label:      0.75rem                      /* Tags, categories */
```

### Spacing System

```
Section padding:  py-24 lg:py-40 (96px → 160px)
Card padding:     p-6 lg:p-10 (24px → 40px)
Element gap:      gap-4 lg:gap-6 (16px → 24px)
Container max:    max-w-7xl (1280px) or max-w-[1440px]
```

### Component Recipes

**Glass Card:**
```jsx
<div className="rounded-2xl p-6 lg:p-10 
  bg-gradient-to-br from-white/[0.05] to-white/[0.02] 
  border border-white/[0.08] 
  backdrop-blur-xl 
  hover:border-white/[0.12] 
  transition-all duration-500">
  {children}
</div>
```

**Gradient Text:**
```jsx
<span className="bg-gradient-to-r from-primary to-primary-light 
  bg-clip-text text-transparent">
  {text}
</span>
```

**Section Header:**
```jsx
<div className="mb-16 lg:mb-24">
  <div className="flex items-center gap-3 mb-6">
    <div className="h-px w-10 bg-gradient-to-r from-transparent to-primary/30" />
    <span className="text-xs uppercase tracking-[0.3em] font-mono text-primary">
      {label}
    </span>
  </div>
  <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
    {title} <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">{highlight}</span>
  </h2>
  <p className="text-lg text-white/60 max-w-xl">
    {description}
  </p>
</div>
```

**Primary Button:**
```jsx
<Link href="/path" 
  className="group relative px-8 py-4 rounded-full text-white font-semibold 
  bg-gradient-to-r from-primary to-primary/80 
  shadow-[0_0_20px_-4px_rgba(var(--primary-rgb),0.3)] 
  hover:shadow-[0_0_30px_-2px_rgba(var(--primary-rgb),0.4)] 
  hover:-translate-y-0.5 
  transition-all duration-300">
  <span className="flex items-center gap-2">
    {text}
    <ArrowIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
  </span>
</Link>
```

## Phase 2: Framer Motion System

### Easing Curves

Use consistent easing across all animations:
```javascript
export const ease = {
  out: [0.22, 1, 0.36, 1],      // Entrance, reveal
  in: [0.55, 0, 1, 0.45],       // Exit
  inOut: [0.65, 0, 0.35, 1],    // State change
  spring: [0.34, 1.56, 0.64, 1], // Interactive
};
```

### Duration Tokens
```javascript
export const duration = {
  instant: 0.1,
  quick: 0.2,
  standard: 0.3,
  slow: 0.5,
  cinematic: 0.8,
};
```

### Hero Entrance Animation

```jsx
"use client";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Status pill */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.7, delay: 0.2, ease }}
      >
        {/* Badge content */}
      </motion.div>

      {/* Main headline */}
      <motion.h1
        initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.9, delay: 0.15, ease }}
        className="text-5xl sm:text-7xl lg:text-[100px] font-extrabold"
      >
        {/* Title */}
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.35, ease }}
      >
        {/* Description */}
      </motion.p>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.55, ease }}
      >
        {/* Buttons */}
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        {/* Stats */}
      </motion.div>
    </section>
  );
}
```

### Scroll Reveal Components

**Option A: CSS-only (lightweight, performant)**
```jsx
// ScrollRevealProvider.tsx
"use client";
import { useEffect } from "react";

export function ScrollRevealProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    document.querySelectorAll(".reveal, .reveal-up, .reveal-scale").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return <>{children}</>;
}
```

**CSS classes:**
```css
.reveal {
  opacity: 0;
  transform: translateY(30px);
  filter: blur(4px);
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
              filter 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
}

.reveal-up {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}
.reveal-up.visible {
  opacity: 1;
  transform: translateY(0);
}

.reveal-scale {
  opacity: 0;
  transform: scale(0.95) translateY(20px);
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.reveal-scale.visible {
  opacity: 1;
  transform: scale(1) translateY(0);
}

/* Stagger delays */
.reveal-delay-1 { transition-delay: 0.1s; }
.reveal-delay-2 { transition-delay: 0.15s; }
.reveal-delay-3 { transition-delay: 0.2s; }
.reveal-delay-4 { transition-delay: 0.25s; }
.reveal-delay-5 { transition-delay: 0.3s; }
```

**Option B: Framer Motion with useInView (for complex sequences)**
```jsx
"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export function ScrollReveal({ children, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.7, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### Carousel Pattern (Testimonials)

```jsx
"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export function TestimonialCarousel({ items }) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);

  const next = useCallback(() => {
    setDirection(1);
    setActive((prev) => (prev + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="relative">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={active}
          initial={{ x: direction > 0 ? 200 : -200, opacity: 0, filter: "blur(4px)" }}
          animate={{ x: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ x: direction > 0 ? -200 : 200, opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.5, ease }}
        >
          {/* Testimonial content */}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
```

### Accordion Pattern (FAQ)

```jsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <button onClick={() => setOpen(!open)} className="w-full text-left">
      <div className="flex items-center justify-between py-5 px-6">
        <span>{question}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
        >
          +
        </motion.span>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
```

## Phase 3: Section Patterns

### Hero Section
- Full viewport height (min-h-screen)
- Background: Gradient orbs + dot grid + optional image
- Content: Badge → Title (gradient word) → Subtitle → CTAs → Stats
- Animation: Staggered entrance (badge → title → subtitle → CTAs → stats)

### Features Section
- Asymmetric bento grid (5-col: 3+2, 2+3, or 3+2+full)
- Large card: Spans 3 cols, contains hero feature
- Small cards: Span 2 cols, stacked with offset (mt-12)
- Full-width card: Summary or CTA banner
- Animation: Scale reveal on scroll

### How It Works Section
- Timeline layout with vertical line
- Step numbers in boxes (120x120px)
- Content cards with hover translate
- Animation: Line grows, steps reveal sequentially

### Testimonials Section
- Single testimonial with carousel
- Large quote with metric highlight
- Author info with avatar
- Navigation: Arrows + dots + counter
- Animation: Slide transition with blur

### Pricing Section
- 3-column grid
- Popular card elevated (-mt-8)
- Features list with check icons
- Animation: Staggered card entrance

### CTA Section
- Full-width gradient card
- Ambient glow orbs
- Clear headline + subtext
- Two buttons (primary + secondary)

### Footer
- 4-column grid (logo + link groups)
- Social icons
- Copyright line

## Phase 4: Background Effects

### Particle Background (Canvas)
```jsx
"use client";
import { useEffect, useRef } from "react";

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let animId: number;

    function init() {
      particles = [];
      const count = Math.floor((w * h) / 18000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.5 + 0.5,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const alpha = (1 - dist / 140) * 0.08;
            ctx.strokeStyle = `rgba(224, 120, 80, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.fillStyle = `rgba(224, 120, 80, ${0.25 + p.r * 0.1})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function update() {
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
    }

    function loop() {
      update();
      draw();
      animId = requestAnimationFrame(loop);
    }

    init();
    loop();
    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      init();
    });

    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}
```

### Dot Grid Overlay
```jsx
<div className="fixed inset-0 dot-grid pointer-events-none z-10 opacity-25" />
```

```css
.dot-grid {
  background-image: radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 28px 28px;
}
```

### Ambient Glow Orbs
```jsx
<div className="glow-orb w-[600px] h-[600px] aurora-float"
  style={{ background: "rgba(224, 120, 80, 0.05)", top: "20%", left: "-10%", filter: "blur(100px)" }} />
<div className="glow-orb w-[450px] h-[450px] aurora-float"
  style={{ background: "rgba(200, 160, 112, 0.04)", bottom: "15%", right: "-5%", filter: "blur(90px)", animationDelay: "-5s" }} />
```

```css
.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

.aurora-float {
  animation: aurora-float 14s ease-in-out infinite alternate;
}

@keyframes aurora-float {
  0% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(15px, -25px) scale(1.04); }
  66% { transform: translate(-10px, 15px) scale(0.96); }
  100% { transform: translate(8px, -8px) scale(1.02); }
}
```

### Section Divider
```jsx
<div className="section-divider absolute top-0 left-0 w-full" />
```

```css
.section-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(224, 120, 80, 0.12) 20%, rgba(200, 160, 112, 0.06) 50%, rgba(224, 120, 80, 0.12) 80%, transparent 100%);
}
```

### Noise Texture
```css
.noise-overlay::after {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.018;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 1;
}
```

## Phase 5: Navigation

### Sticky Nav with Scroll Effect
```jsx
"use client";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled ? "nav-scrolled" : ""
    }`}>
      {/* Nav content */}
    </nav>
  );
}
```

```css
.nav-scrolled {
  background: rgba(14, 12, 10, 0.85) !important;
  backdrop-filter: blur(20px) saturate(1.2);
  -webkit-backdrop-filter: blur(20px) saturate(1.2);
  border-bottom: 1px solid rgba(224, 120, 80, 0.05);
  box-shadow: 0 4px 30px -4px rgba(0, 0, 0, 0.4);
}
```

### Mobile Menu
```jsx
<AnimatePresence>
  {mobileOpen && (
    <motion.div
      initial={{ opacity: 0, height: 0, y: -10 }}
      animate={{ opacity: 1, height: "auto", y: 0 }}
      exit={{ opacity: 0, height: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="md:hidden overflow-hidden rounded-2xl glass-card mb-4 mt-2"
    >
      {/* Mobile menu items */}
    </motion.div>
  )}
</AnimatePresence>
```

## Phase 6: Accessibility

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }
}
```

### Focus Styles
```css
:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}
```

### Screen Reader Only
```css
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

## Complete Landing Page Template

```jsx
import { ParticleBackground } from "./components/ParticleBackground";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { StatsSection } from "./components/StatsSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { PricingSection } from "./components/PricingSection";
import { CTASection } from "./components/CTASection";
import { FAQSection } from "./components/FAQSection";
import { Footer } from "./components/Footer";
import { ScrollRevealProvider } from "./components/ScrollRevealProvider";

export function LandingPage() {
  return (
    <ScrollRevealProvider>
      <div className="min-h-screen relative overflow-hidden">
        <ParticleBackground />
        <Navbar />
        <main>
          <HeroSection />
          <StatsSection />
          <FeaturesSection />
          <HowItWorksSection />
          <TestimonialsSection />
          <PricingSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </ScrollRevealProvider>
  );
}
```

## Common Mistakes to Avoid

1. **Animating too much.** Not every element needs animation. Hero + scroll reveals + hover effects is enough.
2. **Using GSAP when Framer Motion suffices.** Framer Motion handles 95% of landing page needs.
3. **Ignoring reduced motion.** Always add `prefers-reduced-motion` support.
4. **Inconsistent easing.** Use the same easing curve everywhere for cohesion.
5. **Over-decorating.** Glass morphism + gradient text + particles = pick 2 max per section.

## File Structure

```
components/landing/
├── index.ts              # Main export
├── LandingPage.tsx       # Page composition
├── ScrollRevealProvider.tsx
├── ParticleBackground.tsx
├── Navbar.tsx
├── HeroSection.tsx
├── StatsSection.tsx
├── FeaturesSection.tsx
├── HowItWorksSection.tsx
├── TestimonialsSection.tsx
├── PricingSection.tsx
├── FAQSection.tsx
├── CTASection.tsx
└── Footer.tsx

styles/
├── landing.css           # All landing page styles
```

## Quick Reference

| Element | Class/Pattern |
|---------|---------------|
| Glass card | `bg-white/5 backdrop-blur-xl border border-white/8 rounded-2xl` |
| Gradient text | `bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent` |
| Section header | Label (mono, uppercase, tracked) + Title (gradient word) + Subtitle |
| Primary button | Rounded-full, gradient bg, glow shadow, arrow icon |
| Scroll reveal | `.reveal` class + IntersectionObserver |
| Hero entrance | Framer Motion stagger (badge → title → subtitle → CTAs → stats) |
| Section spacing | `py-24 lg:py-40` (120px) |
| Container | `max-w-7xl mx-auto px-6 lg:px-8` |
