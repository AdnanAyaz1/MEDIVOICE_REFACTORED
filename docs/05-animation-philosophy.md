# Animation Philosophy

Every animation should communicate hierarchy.
Animation should guide the user's eye.
Avoid decorative motion.
Avoid random fades.
Every animation must have purpose.
Use motion to tell a story.

## Bad

"Add GSAP animations"

## Good

Every section must have at least 3 animation layers:

- Entrance animation (SplitText, clip-path reveal)
- Scroll-based animation (parallax, pin, scrub)
- Interaction animation (hover, mouse movement)

## Easing Rules

- Use `expo.out` for entrances
- Use `power2.inOut` for transitions
- Use `elastic.out` for playful interactions
- Never use `linear` for UI animations
- Stagger delays: 0.02-0.06s for text, 0.1-0.2s for cards

## Timing Rules

- Hero entrance: 1.2-1.8s
- Section reveals: 0.8-1.2s
- Hover effects: 0.3-0.5s
- Stagger: 0.02-0.08s per element
