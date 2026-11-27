# Architecture Review Checklist

Before writing any code, review your own architecture.

- [ ] If any folder feels unnecessary, remove it
- [ ] If any component is doing multiple jobs, split it
- [ ] If any animation is repeated, extract it
- [ ] Only continue once the architecture is clean

## Folder Structure

```
src/
  components/
    ui/          # Reusable UI primitives
    animations/  # Animation wrappers
    shared/      # App-wide components (Navbar, Footer)
  sections/      # Page sections (max 250 lines each)
  constants/     # All data
  hooks/         # Custom hooks
  utils/         # Utility functions
  assets/        # Static assets
```

## Naming Conventions

- Components: PascalCase (MagneticButton.jsx)
- Hooks: camelCase with "use" prefix (useMagnetic.js)
- Constants: camelCase for objects, UPPER_CASE for config
- Files: match component name exactly
