# Plan: Award-Winning UI Skill

## Overview
Create a comprehensive skill for building award-winning user interfaces with production-quality animations. The skill will be beginner-friendly, focus on GSAP as the primary animation library, and include a partial design system for motion tokens.

## Skill Structure

### **Skill Name:** `award-winning-ui`
### **Location:** `.opencode/skills/award-winning-ui/SKILL.md`

## Skill Content Outline

### **1. Introduction & When to Use**
- Definition of award-winning UI
- Project types: landing pages, web apps, mobile-first
- Quality benchmarks: Awwwards, Dribbble, design recognition
- Prerequisites: Basic HTML/CSS/JS, React knowledge

### **2. Core Principles**
1. **Design Foundation First** - Solid typography, color, spacing before animation
2. **Purposeful Motion** - Every animation must have a user experience reason
3. **Performance Budget** - 60fps is non-negotiable
4. **Accessibility** - Respect `prefers-reduced-motion`
5. **Consistency** - Use design tokens for motion

### **3. Phase 1: Design Foundation**
**Objective:** Establish the visual design system before adding animations.

#### 1.1 Typography System
- Font selection criteria (readability, personality, pairing)
- Type scale with modular ratios
- Responsive typography techniques
- Font loading optimization (FOUT/FOIT prevention)

#### 1.2 Color System
- Primary/secondary/accent color selection
- Semantic color tokens (success, error, warning)
- Color accessibility (WCAG contrast ratios)
- Dark/light mode considerations
- Color psychology for different industries

#### 1.3 Spacing & Layout
- Spacing scale (4px, 8px, 16px grid)
- 12-column grid system
- Responsive breakpoints
- Content width constraints
- Visual hierarchy through spacing

#### 1.4 Component Architecture
- Atomic design principles
- Component variants and states
- Responsive component design
- Component documentation

**Deliverable:** Design system tokens (colors, typography, spacing)

### **4. Phase 2: Motion Design System**
**Objective:** Create a systematic approach to animation.

#### 2.1 Animation Principles for UI
- Disney's 12 principles adapted for digital interfaces
- The "why" behind each animation type
- Motion hierarchy and timing

#### 2.2 Timing & Easing
- Duration scales (instant: 100ms, quick: 200ms, standard: 300ms, slow: 500ms)
- Easing curves (ease-out for entrances, ease-in for exits)
- Spring physics presets (playful, professional, emphatic)
- Stagger patterns for grouped elements

#### 2.3 Animation Categories
1. **Micro-interactions** - Button hovers, toggle switches, input focus
2. **State transitions** - Loading states, success/error feedback
3. **Layout animations** - Component resizing, reordering
4. **Page transitions** - Route changes, modal dialogs
5. **Scroll-linked animations** - Parallax, reveal animations
6. **Hero animations** - Cinematic entrance sequences

#### 2.4 Motion Tokens
- Duration tokens (instant, quick, standard, slow)
- Easing tokens (ease-out, ease-in, spring)
- Stagger tokens (tight, normal, relaxed)
- Component-specific tokens (button, modal, card)

**Deliverable:** Motion token system with GSAP configuration

### **5. Phase 3: GSAP Implementation**
**Objective:** Master GSAP for production-quality animations.

#### 5.1 GSAP Core Concepts
- Tween vs Timeline vs ScrollTrigger
- Property animation (transforms, opacity, color)
- Easing and duration control
- Stagger and sequencing

#### 5.2 Common Animation Patterns
```javascript
// Button hover micro-interaction
gsap.to(button, {
  scale: 1.05,
  duration: 0.2,
  ease: "power2.out"
});

// Scroll-triggered reveal
gsap.from(".section", {
  y: 50,
  opacity: 0,
  duration: 0.8,
  scrollTrigger: {
    trigger: ".section",
    start: "top 80%"
  }
});

// Staggered list animation
gsap.from(".list-item", {
  y: 30,
  opacity: 0,
  stagger: 0.1,
  duration: 0.6
});
```

#### 5.3 Advanced Techniques
- SVG path animations
- Morphing between shapes
- Physics-based springs
- Responsive animations with matchMedia
- Timeline control and sequencing

#### 5.4 Performance Optimization
- Transform vs layout properties
- will-change usage
- RequestAnimationFrame
- GPU acceleration
- Memory management

**Deliverable:** GSAP animation library with common patterns

### **6. Phase 4: Component Implementation**
**Objective:** Build animated components following the design system.

#### 6.1 Button Component
- Hover states (scale, color, shadow)
- Click feedback (press effect)
- Loading states (spinner, progress)
- Disabled states

#### 6.2 Card Component
- Hover tilt effect (3D transform)
- Entrance animations
- Content reveal on hover
- Interactive states

#### 6.3 Navigation
- Menu transitions
- Active state animations
- Mobile menu animations
- Scroll-aware navigation

#### 6.4 Forms & Inputs
- Focus animations
- Validation feedback
- Error states
- Progress indicators

#### 6.5 Modals & Dialogs
- Entrance/exit animations
- Backdrop blur effects
- Focus management
- Scroll locking

#### 6.6 Page Transitions
- Route change animations
- Shared element transitions
- Loading states
- Error boundaries

**Deliverable:** Animated component library with GSAP

### **7. Phase 5: Scroll-Driven Animations**
**Objective:** Create cinematic scroll experiences.

#### 7.1 ScrollTrigger Fundamentals
- Trigger setup and configuration
- Start/end positions
- Scrub (scroll-linked) animations
- Pinning sections

#### 7.2 Common Scroll Patterns
- Parallax backgrounds
- Text reveal animations
- Progress indicators
- Section transitions
- Horizontal scrolling

#### 7.3 Hero Sections
- Cinematic entrance sequences
- Text animations (word-by-word, character-by-character)
- Background animations (gradients, particles)
- Scroll-triggered transformations

#### 7.4 Landing Page Anatomy
- Hero section
- Features/benefits
- Social proof
- Call-to-action
- Footer

**Deliverable:** Scroll animation examples and templates

### **8. Phase 6: Performance & Accessibility**
**Objective:** Ensure animations are fast and inclusive.

#### 8.1 Performance Budget
- Frame rate monitoring
- Performance profiling
- Bundle size optimization
- Critical rendering path

#### 8.2 Accessibility
- `prefers-reduced-motion` support
- Focus management
- Screen reader considerations
- Keyboard navigation
- Color contrast

#### 8.3 Cross-Browser Testing
- Browser compatibility
- Mobile performance
- Fallback strategies
- Progressive enhancement

**Deliverable:** Performance testing checklist and accessibility audit

### **9. Phase 7: Testing & Polish**
**Objective:** Final quality assurance and refinement.

#### 9.1 Visual Testing
- Screenshot comparisons
- Responsive testing
- Dark/light mode testing
- Animation timing verification

#### 9.2 User Testing
- Usability testing with animations
- A/B testing animation variants
- Feedback collection
- Iterative refinement

#### 9.3 Documentation
- Animation guidelines
- Component documentation
- Usage examples
- Troubleshooting guide

**Deliverable:** Testing documentation and quality checklist

## Implementation Plan

### **Step 1: Create Skill Directory Structure**
```
.opencode/skills/award-winning-ui/
├── SKILL.md                 # Main skill file
├── references/              # Example files and templates
│   ├── animations/
│   │   ├── micro-interactions.js
│   │   ├── scroll-animations.js
│   │   └── page-transitions.js
│   ├── components/
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── navigation.tsx
│   └── design-tokens/
│       ├── colors.css
│       ├── typography.css
│       └── motion.css
└── examples/                # Complete example projects
    ├── landing-page/
    └── dashboard/
```

### **Step 2: Write Main Skill File**
- Follow production-app skill structure
- Include phases with clear objectives
- Provide code examples for each concept
- Include decision frameworks and tradeoffs
- Add troubleshooting sections

### **Step 3: Create Reference Files**
- GSAP animation patterns
- Component implementations
- Design token examples
- Performance optimization guides

### **Step 4: Add Example Projects**
- Complete landing page with scroll animations
- Dashboard with micro-interactions
- Mobile-first responsive design

## Key Features

### **Beginner-Friendly Approach**
- Step-by-step instructions
- "Why" explanations for each decision
- Code examples with comments
- Common mistakes to avoid
- Learning progression from simple to complex

### **GSAP Focus**
- Core GSAP concepts
- ScrollTrigger for scroll animations
- Timeline sequencing
- Performance optimization
- React integration patterns

### **Partial Design System**
- Motion tokens (duration, easing, stagger)
- Component animation guidelines
- Color and typography tokens
- Responsive design principles

### **Production Quality**
- Performance budgets
- Accessibility compliance
- Cross-browser testing
- Error handling
- Documentation standards

## Success Metrics

1. **Design Quality** - Animations feel purposeful and polished
2. **Performance** - Consistent 60fps on mid-tier devices
3. **Accessibility** - Respects user motion preferences
4. **Maintainability** - Clear code structure and documentation
5. **Reusability** - Components and patterns work across projects

## Next Steps

1. Review this plan
2. Provide feedback on structure and content
3. Approve before implementation
4. Create the skill file with detailed content
5. Add reference files and examples
6. Test with sample projects