# URL-Based Search Guide (`SearchBar` + `useCalls`)

This document explains the URL-driven search architecture used on the Calls page: [SearchBar.tsx](../src/components/ui/search/SearchBar.tsx) writes the search term to the URL query string, and [useCalls.ts](../src/hooks/useCalls.ts) reads it from the URL to fetch matching records—with zero search props or callbacks passed through the parent page.

---

## 1. How the Flow Works

```text
User types in <SearchBar />
        │
        ▼  (300ms debounce)
router.replace(`${pathname}?search=...`, { scroll: false })
        │
        ▼  (Next.js App Router updates URL)
useSearchParams() in useCalls() emits new search value
        │
        ▼  (useEffect -> fetchCalls)
api.get('/api/calls?search=...')
```

---

## 2. Navigation & Param Hooks Used

All three hooks come from `next/navigation`:

| Hook | Purpose | Return Type / Value |
| :--- | :--- | :--- |
| `usePathname()` | Returns the current route path without query parameters. | `string` (e.g. `"/dashboard/calls"`) |
| `useSearchParams()` | Returns a read-only `ReadonlyURLSearchParams` instance for the current URL's query string. Triggers a re-render when query params change. | `ReadonlyURLSearchParams` (`.get('search')` returns `string \| null`, `.toString()` returns `string`) |
| `useRouter()` | Provides client-side navigation methods. We use `router.replace(url, { scroll: false })` to update the URL without adding a history entry per search or scrolling to the top. | `AppRouterInstance` |

> **Why `new URLSearchParams(searchParams.toString())`?**
> `useSearchParams()` returns a **read-only** object. Wrapping `searchParams.toString()` in `new URLSearchParams(...)` creates a mutable copy so we can call `.set('search', ...)` or `.delete('search')` while preserving any other query parameters already in the URL.

---

## 3. Outputs at Different Points

Assume the user is on `/dashboard/calls`.

| Stage | Browser URL | `usePathname()` | `searchParams.toString()` | `searchParams.get('search')` | `SearchBar` `query` | `useCalls` `search` | API Request URL |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Initial load (no query)** | `/dashboard/calls` | `"/dashboard/calls"` | `""` | `null` | `""` | `""` | `/api/calls` |
| **2. User types `"sarah"` (before 300ms)** | `/dashboard/calls` | `"/dashboard/calls"` | `""` | `null` | `"sarah"` | `""` | *(no new request yet)* |
| **3. After 300ms debounce** | `/dashboard/calls?search=sarah` | `"/dashboard/calls"` | `"search=sarah"` | `"sarah"` | `"sarah"` | `"sarah"` | `/api/calls?search=sarah` |
| **4. Page refresh / shared link** | `/dashboard/calls?search=sarah` | `"/dashboard/calls"` | `"search=sarah"` | `"sarah"` | `"sarah"` *(initialized from URL)* | `"sarah"` | `/api/calls?search=sarah` |
| **5. User clears input (after 300ms)** | `/dashboard/calls` | `"/dashboard/calls"` | `""` | `null` | `""` | `""` | `/api/calls` |
| **6. With another param (`?outcome=completed`) + `"sarah"`** | `/dashboard/calls?outcome=completed&search=sarah` | `"/dashboard/calls"` | `"outcome=completed&search=sarah"` | `"sarah"` | `"sarah"` | `"sarah"` | `/api/calls?search=sarah` |

---

## 4. Line-by-Line Trace with an Example Input

**Scenario:**
- Current browser URL: `/dashboard/calls?outcome=completed`
- User types `"  sarah  "` into `<SearchBar placeholder="Search calls..." />`
- 300ms passes after the last keystroke.

### A. Inside `SearchBar.tsx` (line by line)

```tsx
const router = useRouter();
// -> AppRouterInstance (provides router.replace)

const pathname = usePathname();
// -> "/dashboard/calls"

const searchParams = useSearchParams();
// -> ReadonlyURLSearchParams { "outcome" => "completed" }

const [query, setQuery] = useState(() => searchParams.get('search') ?? '');
// Initial render: searchParams.get('search') is null -> query = ""
// User types "  sarah  ": onChange calls setQuery("  sarah  ") -> query = "  sarah  "

useEffect(() => {
  const currentSearch = searchParams.get('search') ?? '';
  // -> "" (since URL only has ?outcome=completed right now)

  const trimmed = query.trim();
  // -> "sarah" (leading/trailing spaces removed)

  if (trimmed === currentSearch) return;
  // -> "sarah" === "" is false, so we continue

  const timer = setTimeout(() => {
    const params = new URLSearchParams(searchParams.toString());
    // searchParams.toString() -> "outcome=completed"
    // params -> URLSearchParams { "outcome" => "completed" }

    if (trimmed) {
      params.set('search', trimmed);
      // trimmed is "sarah" -> params -> URLSearchParams { "outcome" => "completed", "search" => "sarah" }
    } else {
      params.delete('search');
      // (skipped here; if user cleared input, removes "search" while keeping "outcome=completed")
    }

    const qs = params.toString();
    // -> "outcome=completed&search=sarah"

    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    // qs is truthy -> calls router.replace("/dashboard/calls?outcome=completed&search=sarah", { scroll: false })
  }, 300);

  return () => clearTimeout(timer);
  // Cancels previous timer if user types another character before 300ms
}, [query, pathname, router, searchParams]);
```

### B. Inside `useCalls.ts` (line by line after URL updates)

```ts
const searchParams = useSearchParams();
// URL updated -> ReadonlyURLSearchParams { "outcome" => "completed", "search" => "sarah" }

const search = searchParams.get('search') ?? '';
// -> "sarah"

const [calls, setCalls] = useState<Call[]>([]);
// -> [] (until fetch resolves)

const [isLoading, setIsLoading] = useState(true);
// -> true

const fetchCalls = useCallback(async () => {
  setIsLoading(true);
  // -> isLoading = true

  const params = new URLSearchParams();
  // -> URLSearchParams {} (empty)

  if (search) {
    params.set('search', search);
    // search is "sarah" -> params -> URLSearchParams { "search" => "sarah" }
  }

  const qs = params.toString();
  // -> "search=sarah"

  const url = qs ? `/api/calls?${qs}` : '/api/calls';
  // -> "/api/calls?search=sarah"

  const data = await api.get<CallsListResponse>(url, {
    errorMessage: 'Failed to load calls.',
  });
  // -> GET /api/calls?search=sarah
  // -> data = { calls: [ { id: "...", patientName: "Sarah Connor", ... } ], total: 1 }

  if (data) {
    setCalls(data.calls ?? []);
    // -> calls = [ { id: "...", patientName: "Sarah Connor", ... } ]
  }

  setIsLoading(false);
  // -> isLoading = false
}, [search]);

useEffect(() => {
  void fetchCalls();
  // Runs on mount and whenever `search` changes -> triggers GET /api/calls?search=sarah
}, [fetchCalls]);
```

---

## 5. Code Snapshots

### `src/components/ui/search/SearchBar.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  placeholder = 'Search...',
  className = 'max-w-lg w-full',
}: SearchBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('search') ?? '');

  useEffect(() => {
    const currentSearch = searchParams.get('search') ?? '';
    const trimmed = query.trim();
    if (trimmed === currentSearch) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (trimmed) {
        params.set('search', trimmed);
      } else {
        params.delete('search');
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 300);

    return () => clearTimeout(timer);
  }, [query, pathname, router, searchParams]);

  return (
    <Input
      type="text"
      icon={Search}
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder={placeholder}
      containerClassName={className}
      className="h-9 bg-white"
    />
  );
}
```

### `src/hooks/useCalls.ts`

```ts
'use client';

import { api } from '@/lib/api-client';
import type { Call, CallsListResponse } from '@/types';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

/**
 * Fetches and exposes call records for the Calls page using the URL search param.
 */
export function useCalls() {
  const searchParams = useSearchParams();
  const search = searchParams.get('search') ?? '';

  const [calls, setCalls] = useState<Call[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCalls = useCallback(async () => {
    setIsLoading(true);
    const params = new URLSearchParams();
    if (search) {
      params.set('search', search);
    }
    const qs = params.toString();
    const url = qs ? `/api/calls?${qs}` : '/api/calls';

    const data = await api.get<CallsListResponse>(url, {
      errorMessage: 'Failed to load calls.',
    });

    if (data) {
      setCalls(data.calls ?? []);
    }

    setIsLoading(false);
  }, [search]);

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
