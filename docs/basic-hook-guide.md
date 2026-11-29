# Basic Table Hook Guide & Snapshot

Corresponding to [table-guide.md](./table-guide.md), this document captures the most basic custom hook pattern in MediVoice: a single `fetchCalls` function that loads records on mount and exposes `{ calls, isLoading, fetchCalls }` to the page.

---

## Responsibilities

- **State**: Holds only `calls` (`Call[]`) and `isLoading` (`boolean`).
- **Fetching**: Uses `api.get<CallsListResponse>('/api/calls', { errorMessage: 'Failed to load calls.' })` inside a `useCallback`.
- **Lifecycle**: Triggers `fetchCalls()` once on mount via `useEffect`.
- **Return Contract**: `{ calls, isLoading, fetchCalls }` — no search, filter, sort, pagination, or modal state.

---

## Snapshot: `src/hooks/useCalls.ts`

```ts
'use client';

import { api } from '@/lib/api-client';
import type { Call, CallsListResponse } from '@/types';
import { useCallback, useEffect, useState } from 'react';

/**
 * Fetches and exposes call records for the Calls page.
 */
export function useCalls() {
  const [calls, setCalls] = useState<Call[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCalls = useCallback(async () => {
    setIsLoading(true);
    const data = await api.get<CallsListResponse>('/api/calls', {
      errorMessage: 'Failed to load calls.',
    });

    if (data) {
      setCalls(data.calls ?? []);
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    void fetchCalls();
  }, [fetchCalls]);

  return {
    calls,
    isLoading,
    fetchCalls,
  };
}
```

---

## Page Usage (`src/app/dashboard/calls/page.tsx`)

```tsx
const { calls, isLoading } = useCalls();

return (
  <CallsTable
    calls={calls}
    isLoading={isLoading}
  />
);
```
