# React Code Standards

## Size Limits

- Every section: less than 250 lines
- Every component: less than 120 lines
- Every hook: less than 50 lines

## Structure

- Extract reusable hooks
- Extract reusable animation helpers
- No duplicated GSAP code
- No duplicated Tailwind classes
- Prefer composition
- Avoid deeply nested JSX
- Use semantic HTML

## Component Pattern

```jsx
// Good: Composition
const Section = () => (
  <section>
    <SectionHeader />
    <SectionContent />
    <SectionFooter />
  </section>
);

// Bad: Monolithic
const Section = () => <section>{/* 200 lines of JSX */}</section>;
```

## Hook Pattern

```jsx
// Good: Extracted animation logic
const useSectionReveal = (ref) => {
  useGSAP(() => {
    gsap.from(ref.current, { ... });
  }, { scope: ref });
};

// Bad: Inline animation logic
const Section = () => {
  const ref = useRef();
  useGSAP(() => {
    // 20 lines of GSAP code
  });
};
```
