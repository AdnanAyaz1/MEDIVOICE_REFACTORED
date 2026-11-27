# Agent Guidelines & Engineering Standards

These standards define the architectural patterns, code conventions, and file organization for this repository. Every agent working in this codebase must adhere strictly to these rules.

## Core Rules

1. **Strict Route Isolation (Next.js App Router)**:
   - Folders under `src/app/**` must strictly contain **only `page.tsx`** (and optional `layout.tsx` or `route.ts`).
   - Never declare components, hooks, types, or constants inside `src/app/`.

2. **Pure UI Composition (Single Component per File)**:
   - Top-level screens and modals should be concise orchestrators (~30–65 lines).
   - Zero raw business logic, `fetch()`, timers, or WebRTC handling inside visual components.
   - Decompose UI into dedicated sub-component files with clean single-responsibility interfaces.

3. **100% Uniform Form Pattern**:
   - Every form must use:
     1. **Zod Schema** in `src/lib/validations/`
     2. **React Hook Form** with `zodResolver`
     3. **Custom Hook** in `src/hooks/`
     4. **Sub-components** in `src/components/` with field error feedback (`errors.<field>?.message`).

4. **Logic Belongs Exclusively in Custom Hooks**:
   - Place all state, effects, API queries/mutations, and live calculations in `src/hooks/`.

5. **Declarative SDKs & Column Builders**:
   - For tables, always use `TableSDK` and `tableColumn` builders from `@/constants/tableColumn`.

For full patterns and examples, refer to the workspace skill:
- [.agents/skills/clean-architecture-standards/SKILL.md](file:///.agents/skills/clean-architecture-standards/SKILL.md)
