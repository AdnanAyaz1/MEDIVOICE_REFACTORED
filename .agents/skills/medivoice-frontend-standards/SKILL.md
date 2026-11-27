---
name: medivoice-frontend-standards
description: Architectural standards, component structure, custom hook conventions, typed API client usage, skeleton loaders, and empty state rules for MediVoice React/Next.js frontend. Use whenever creating, modifying, or refactoring frontend components, hooks, or pages.
metadata:
  version: "1.0.0"
  author: "MediVoice Engineering"
  date: "November 2026"
---

# MediVoice Frontend Architecture & UI Standards

This skill documents and enforces frontend architecture, component decomposition, state management, and API integration standards across the MediVoice React 19 / Next.js 15 App Router codebase.

It serves as the direct frontend counterpart to `medivoice-backend-api`.

---

## 1. Core Philosophy

1. **Zero Ad-Hoc Fetch & Try/Catch Gymnastics**:
   - Never write raw `await fetch(...)`, manual JSON parsing, or verbose `try/catch/finally` blocks inside hooks or components.
   - Always use the unified API client (`api`) from `@/lib/api-client`.
   - The client handles JSON headers, body serialization, HTTP/domain error parsing, and automatic user toasts (`showError`, `showSuccess`).

2. **Clean Separation of Concerns (Hook vs View)**:
   - **View Components** (`BillingView`, `GeneralSettings`, etc.) must remain purely declarative presentation components.
   - All reactive state (`useState`), lifecycle effects (`useEffect`), API dispatches, and computed states must live in a dedicated custom hook (`useBilling`, `useClinicSettings`) in `src/hooks/`.
   - All hooks must be exported through `src/hooks/index.ts`.

3. **Four Universal UI States**:
   Every data-driven UI surface must cleanly handle four explicit lifecycle states:
   1. **Loading**: Renders a dedicated skeleton from `@/components/skeletons`.
   2. **Empty**: Renders a dedicated component from `@/components/empty-states`.
   3. **Error**: Automatically surfaced via toast notification (`showError: true`).
   4. **Populated**: Renders polished presentation cards, lists, or forms.

4. **Zero Inline Props & Magic Strings**:
   - Props interfaces must **never** be defined inside component files. Place them in `@/types/` (e.g. `@/types/billing`, `@/types/settings`).
   - Domain status strings (e.g. `'active'`, `'trialing'`, `'canceled'`) must **never** be hardcoded. Use central constants from `@/constants/` (e.g. `SUBSCRIPTION_STATUS`).

---

## 2. Standard Client API Integration (`@/lib/api-client`)

All client-side HTTP calls must use `api` from `@/lib/api-client`:

```typescript
import { api } from '@/lib/api-client';

// ── GET Request with Auto-Toast Error ─────────────────────────────
const data = await api.get<{ subscription: ClinicSubscription | null }>(
  '/api/billing/subscription',
  { showError: true }
);

// ── POST Request with Success Toast ──────────────────────────────
const result = await api.post<{ url: string }>(
  '/api/billing/portal',
  { plan: 'PRO' },
  {
    showError: true,
    showSuccess: true,
    successMessage: 'Redirecting to customer portal...',
  }
);
```

### Available Methods:
* `api.get<T>(url, options)`
* `api.post<T>(url, body, options)`
* `api.put<T>(url, body, options)`
* `api.patch<T>(url, body, options)`
* `api.delete<T>(url, options)`

### Available Options (`ApiOptions`):
* `showError?: boolean` (default: `true`) — Displays a red toast if the request fails or server returns `success: false`.
* `showSuccess?: boolean` (default: `false`) — Displays a green success toast on completion.
* `successMessage?: string` — Custom text for the success toast.
* `errorMessage?: string` — Override message for the failure toast.

---

## 3. Standard Custom Hook Pattern

All data operations and states belong in `src/hooks/use<Feature>.tsx`:

```tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import { api } from '@/lib/api-client';
import { SUBSCRIPTION_STATUS } from '@/constants/billing';
import type { ClinicSubscription, BillingInterval } from '@/types/billing';

export function useBilling() {
  const [interval, setInterval] = useState<BillingInterval>('MONTHLY');
  const [subscription, setSubscription] = useState<ClinicSubscription | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSubscription = useCallback(async () => {
    const data = await api.get<{ subscription: ClinicSubscription | null }>(
      '/api/billing/subscription',
      { showError: true }
    );

    if (data?.subscription) {
      setSubscription(data.subscription);
    } else {
      setSubscription(null);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    fetchSubscription();
  }, [fetchSubscription]);

  // Derived / computed properties (using constants, not magic strings!)
  const isTrial = subscription?.status === SUBSCRIPTION_STATUS.TRIALING;
  const isActive = subscription?.status === SUBSCRIPTION_STATUS.ACTIVE;

  return {
    interval,
    setInterval,
    subscription,
    loading,
    isTrial,
    isActive,
    fetchSubscription,
  };
}
```

---

## 4. Directory & File Placement Rules

| Asset | Target Location | Index Export Required? |
| :--- | :--- | :--- |
| **Component Props & Interfaces** | `src/types/<domain>.ts` | Yes (`src/types/index.ts`) |
| **Business Logic / State Hooks** | `src/hooks/use<Feature>.tsx` | Yes (`src/hooks/index.ts`) |
| **Skeleton Loaders** | `src/components/skeletons/<Feature>Skeleton.tsx` | Yes (`src/components/skeletons/index.ts`) |
| **Empty State Displays** | `src/components/empty-states/<Name>EmptyState.tsx` | Yes (`src/components/empty-states/index.ts`) |
| **Error State Displays** | `src/components/error-states/<Name>ErrorState.tsx` | Yes (`src/components/error-states/index.ts`) |
| **Status Enums & Constants** | `src/constants/<domain>.ts` | Yes (`src/constants/index.ts`) |
| **Presentational Components** | `src/components/dashboard/<feature>/` | Yes (`src/components/dashboard/<feature>/index.ts`) |

---

## 5. Standard Presentation Component Pattern

Presentation components should be clean, declarative, and consume custom hooks:

```tsx
'use client';

import { useBilling } from '@/hooks';
import type { CurrentSubscriptionBannerProps } from '@/types/billing';
import { SubscriptionBannerSkeleton } from '@/components/skeletons';
import { NoSubscriptionEmptyState } from '@/components/empty-states';
import { SUBSCRIPTION_STATUS } from '@/constants/billing';

export function CurrentSubscriptionBanner({
  subscription,
  loading = false,
  onManagePayment,
}: CurrentSubscriptionBannerProps) {
  // 1. Loading State
  if (loading) {
    return <SubscriptionBannerSkeleton />;
  }

  // 2. Empty State
  if (!subscription) {
    return <NoSubscriptionEmptyState />;
  }

  // 3. Derived Status (Constants, no magic strings)
  const isTrial = subscription.status === SUBSCRIPTION_STATUS.TRIALING;

  return (
    <div className="rounded-2xl border border-teal-500/25 p-5">
      {/* Declarative UI presentation */}
    </div>
  );
}
```

---

## 6. Summary Checklist for Frontend Changes

Before claiming frontend work is complete:
- [ ] No raw `fetch()` or nested `try/catch/finally` inside components/hooks — used `api` from `@/lib/api-client`
- [ ] All props interfaces declared in `src/types/` (never inline in component files)
- [ ] Loading state uses a dedicated skeleton from `src/components/skeletons/`
- [ ] Empty state uses a dedicated component from `src/components/empty-states/`
- [ ] All status checks and trial durations use constants from `src/constants/` (e.g. `SUBSCRIPTION_STATUS`, `BASIC_PLAN_FREE_TRIALS`, `PRO_PLAN_FREE_TRIALS`)
- [ ] Logic, network calls, and state extracted to a hook in `src/hooks/` and exported via `src/hooks/index.ts`
- [ ] Build passes typecheck cleanly with `npx tsc --noEmit`
