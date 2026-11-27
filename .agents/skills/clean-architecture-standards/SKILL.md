---
name: clean-architecture-standards
description: Enforce the user's strict frontend architecture standards: pure UI composition, custom hook logic isolation, uniform Zod + React Hook Form standardization, Table/Calendar SDK abstractions, single component per file, and pure Next.js route isolation.
metadata:
  version: "1.0.0"
  author: "User Architectural Standards"
  date: "November 2026"
---

# Clean Architecture & Declarative Frontend Standards

This skill documents and enforces the strict architectural principles, component conventions, and state-management rules required across the entire codebase.

---

## Core Philosophy

1. **Pure UI Composition (No Logic in JSX)**:
   - UI components and modals must only render visual JSX.
   - Zero raw `fetch()` calls, WebRTC listeners, interval timers, or complex state machines inside component files.
   - Top-level components should read like clean outlines (~30–65 lines), assembled from small, focused UI sub-components.

2. **Logic Belongs Exclusively in Custom Hooks**:
   - Every feature must have a dedicated hook (`usePatientForm`, `useLiveKitCall`, `useGeneralSettings`, `useCalendarData`, etc.).
   - The hook manages state, effects, API queries/mutations, validation results, and exposes clean declarative handlers (`handleSubmit`, `handleClose`, `reset`).

3. **Uniform Form Architecture Across 100% of the App**:
   - Every single form in the app must follow the exact same 4-part structure:
     1. **Zod Schema** in `src/lib/validations/<domain>.ts` with inferred type `z.infer<typeof schema>`.
     2. **React Hook Form** via `useForm` with `@hookform/resolvers/zod`.
     3. **Custom Hook** in `src/hooks/use<Domain>Form.ts` encapsulating submit handling, server error state, and reset.
     4. **Sub-component Presentation** in `src/components/` rendering field-level validation feedback (`errors.<field>?.message`) and red-tinted focus/border styling on error.

4. **Single Component Per File**:
   - Every file exports exactly one component or helper.
   - Helper objects, builders, and sub-components must be extracted into their own respective files in `src/constants/` or `src/components/`.

5. **Declarative SDK & Column Builder Patterns**:
   - Tables and complex widgets must use declarative SDK abstractions (e.g. `TableSDK`, `CalendarSDK`).
   - Column builders belong in `src/constants/tableColumn.tsx` using factory methods (`tableColumn.text`, `tableColumn.badge`, `tableColumn.date`, `tableColumn.select`, `tableColumn.actions`).

6. **Pure Route Isolation (Next.js App Router)**:
   - Folders under `src/app/**` must **strictly contain only `page.tsx`** (and optional `layout.tsx` / `route.ts`).
   - Zero components, types, hooks, or constants declared inside `src/app`. All code must live in `@/components`, `@/hooks`, `@/types`, `@/constants`, and `@/lib`.

---

## Directory & Responsibility Map

| Directory | Allowed Contents | Forbidden Contents |
|---|---|---|
| `src/app/**` | Route entrypoints (`page.tsx`) only. Thin containers (~15–30 lines). | Component JSX definitions, custom hooks, API calls, types. |
| `src/components/**` | Presentation components and decomposed UI sub-components. | Direct API mutations, raw `fetch()`, business logic calculations. |
| `src/hooks/**` | Custom hooks managing state, data-fetching, form validation, and event handling. | Direct JSX markup, styling classes. |
| `src/lib/validations/**` | Zod schemas and inferred TypeScript types. | React hooks, JSX, browser APIs. |
| `src/types/**` | TypeScript interfaces and type aliases. Single source of truth. | Runtime code, default values, components. |
| `src/constants/**` | Static configuration, options lists, initial form states, column builders. | Dynamic runtime state, direct API calls. |

---

## Detailed References

For exact implementation guides and code templates:
- [Form Standardization (Zod + RHF + Hook)](./references/form-standardization.md)
- [Component Decomposition & Sub-components](./references/component-decomposition.md)
- [Table & Calendar SDK Patterns](./references/table-and-sdk-patterns.md)
