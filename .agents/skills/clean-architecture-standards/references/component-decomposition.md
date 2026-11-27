# Component Decomposition Reference

## 1. Single Component Per File
- **Never** export multiple visual components or define long sub-renderers inside a parent file.
- **Never** place helper builder objects (like column definitions) in the same file as the component.
- Extract any discrete visual section (e.g. `LiveKitBanner`, `LiveKitStatusIcon`, `LiveKitControls`, `LiveKitCliInfo`) into its own `.tsx` file.

## 2. Target Component Size
- Target length for top-level pages and modals is **30 to 65 lines**.
- The top-level component should act as an orchestrator:
  1. Calls the custom hook.
  2. Passes data down to 2–4 clean sub-components.
  3. Contains zero imperative code.

## 3. Sub-Component Structure
- Props must be strongly typed with explicit TypeScript interfaces from `src/types/`.
- Sub-components must be re-exported cleanly from their local `index.ts`.

```
src/components/dashboard/calls/
├── LiveKitBanner.tsx       # Sub-component 1: status overview banner
├── LiveKitStatusIcon.tsx   # Sub-component 2: animated status badge
├── LiveKitControls.tsx     # Sub-component 3: mute/end/start action buttons
├── LiveKitCliInfo.tsx      # Sub-component 4: CLI configuration table
├── LiveKitTestModal.tsx    # Orchestrator modal (~50 lines)
└── index.ts                # Unified public exports
```
