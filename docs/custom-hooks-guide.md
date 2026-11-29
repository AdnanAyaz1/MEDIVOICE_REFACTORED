# Custom Hooks Architecture Guide

In MediVoice, custom hooks in `src/hooks/` own **all client state, side effects, API requests, race-condition guards, pagination, and event handlers**. Next.js route files (`src/app/**`) and UI components (`src/components/**`) remain pure presentational orchestrators.

This guide documents the standard pattern using the **Calls** page as the reference implementation.

---

## 1. Layer Responsibilities

| Layer | Reference File | Responsibility |
| :--- | :--- | :--- |
| **Route / Page** | `src/app/dashboard/calls/page.tsx` | Calls `useCalls()` once, destructures state and handlers, and wires them into pure UI components (`SearchBar`, `TableFilter`, `CallsTable`, `TablePagination`, `CallDetailsModal`). Contains zero `useState`, `useEffect`, or `fetch` calls. |
| **Feature Hook** | `src/hooks/useCalls.ts` | Owns domain state, query string building, API calls (`api.get` / `api.delete`), stale-request cancellation, modal selection, and local state updates after mutations. |
| **Shared Utility Hook** | `src/hooks/useTablePagination.ts` | Composed inside feature hooks to handle client-side page slicing, `pageSize` state, and background batch prefetching (`onFetchMore`). |
| **Pure UI Component** | `src/components/dashboard/calls/CallsTable.tsx` | Receives `calls`, `isLoading`, `onSort`, `onView`, and `onDelete` as props and renders only. |

---

## 2. Anatomy of a Feature Hook (`src/hooks/useCalls.ts`)

### A. `'use client'` Directive & Constants
Hooks that use React state or effects start with `'use client';`. Tuning constants live at module scope:

```ts
const INITIAL_PAGE_SIZE = 15;
const INITIAL_BATCH_SIZE = INITIAL_PAGE_SIZE * 4;
```

### B. State & Stale-Request Guard
`useCalls` separates state into three groups plus a concurrency ref:
1. **Server data & loading**: `calls`, `totalCount`, `loadedCount`, `isLoading`.
2. **UI interaction state**: `selectedCall` (controls `CallDetailsModal` open/close).
3. **Query controls**: `searchQuery`, `outcomeFilter`, `sentimentFilter`, `sortBy`, `sortOrder`.
4. **Concurrency guard**: `requestIdRef = useRef(0)` increments on every fetch. When an async request resolves, if `requestId !== requestIdRef.current`, the stale response is discarded so rapid filter/search changes never overwrite newer results.

```ts
const fetchCalls = useCallback(async () => {
  const requestId = ++requestIdRef.current;
  setIsLoading(true);
  const data = await api.get<CallsListResponse>(
    `/api/calls?${buildQuery(0, INITIAL_BATCH_SIZE)}`,
    { errorMessage: 'Failed to load calls.' }
  );

  if (requestId !== requestIdRef.current) return;

  if (data) {
    const list = data.calls ?? [];
    setCalls(list);
    setLoadedCount(list.length);
    setTotalCount(data.total ?? list.length);
  }

  setIsLoading(false);
}, [buildQuery]);
```

### C. Query String Construction
`buildQuery` wraps `buildTableQueryString` (`src/lib/table-query.ts`) in `useCallback` with all search, filter, and sort states as dependencies. Filter values equal to `'all'` are automatically omitted from the query string.

```ts
const buildQuery = useCallback(
  (skip: number, take: number) =>
    buildTableQueryString({
      skip,
      take,
      search: searchQuery,
      filters: {
        outcome: outcomeFilter,
        sentiment: sentimentFilter,
      },
      sortBy,
      sortOrder,
    }),
  [searchQuery, outcomeFilter, sentimentFilter, sortBy, sortOrder]
);
```

### D. Data Fetching via `api` Client
All network requests go through `api` (`src/lib/api-client.ts`):
- `api.get<T>(url, options)`
- `api.post<T>(url, options)`
- `api.put<T>(url, options)`
- `api.patch<T>(url, options)`
- `api.delete<T>(url, options)`

Every method accepts a single `(url, options?: ApiOptions)` signature where `body`, `headers`, `showSuccess`, `successMessage`, `showError`, and `errorMessage` all live inside `options`.

- **Initial / filtered fetch (`fetchCalls`)**: Replaces `calls`, `loadedCount`, and `totalCount`.
- **Incremental fetch (`fetchMoreCalls`)**: Appends new records (`setCalls((prev) => [...prev, ...data.calls])`) when `useTablePagination` reaches the prefetch threshold.

### E. Composing Shared Hooks (`useTablePagination`)
Feature hooks compose `useTablePagination` (`src/hooks/useTablePagination.ts`) instead of reimplementing pagination logic:

```ts
const pagination = useTablePagination({
  items: calls,
  totalCount,
  loadedCount,
  initialPageSize: INITIAL_PAGE_SIZE,
  onFetchMore: fetchMoreCalls,
});
const { resetPage } = pagination;

useEffect(() => {
  resetPage();
  void fetchCalls();
}, [resetPage, fetchCalls]);
```

Whenever `fetchCalls` changes (because search, filter, or sort changed), the effect resets to page `1` and fetches a fresh batch.

### F. Mutations & Local State Sync
Mutations pass toast options directly to `api.*` and update local state in-place when possible to avoid unnecessary full refetches:

```ts
const handleDeleteCall = useCallback(async (call: Call) => {
  const data = await api.delete<{ deleted: boolean; id: string }>(
    `/api/calls/${call.id}`,
    {
      showSuccess: true,
      successMessage: 'Call record deleted.',
      errorMessage: 'Failed to delete call record.',
    }
  );

  if (data?.deleted) {
    setCalls((prev) => prev.filter((item) => item.id !== call.id));
    setLoadedCount((prev) => Math.max(0, prev - 1));
    setTotalCount((prev) => Math.max(0, prev - 1));
    setSelectedCall((prev) => (prev?.id === call.id ? null : prev));
  }
}, []);
```

### G. Stable Return Contract
The hook returns a flat, UI-ready object so the page component only needs a single destructuring call:

```ts
return {
  calls,
  paginatedCalls: pagination.paginatedItems,
  pagination,
  isLoading,
  handleSearch: setSearchQuery,
  handleOutcomeFilter: setOutcomeFilter,
  handleSentimentFilter: setSentimentFilter,
  handleSort,
  selectedCall,
  handleViewCall,
  closeCallModal,
  handleDeleteCall,
  refetchCalls: fetchCalls,
};
```

---

## 3. Page Wiring (`src/app/dashboard/calls/page.tsx`)

The page component only destructures `useCalls()` and passes props down:

```tsx
export default function CallsPage() {
  const {
    paginatedCalls,
    pagination,
    isLoading,
    handleSearch,
    handleOutcomeFilter,
    handleSentimentFilter,
    handleSort,
    selectedCall,
    handleViewCall,
    closeCallModal,
    handleDeleteCall,
  } = useCalls();

  return (
    <motion.div ...>
      <PageHeader ... />
      <SearchBar onSearch={handleSearch} ... />
      <TableFilter label="Outcome" onFilter={handleOutcomeFilter} ... />
      <TableFilter label="Sentiment" onFilter={handleSentimentFilter} ... />
      <CallsTable
        calls={paginatedCalls}
        onSort={handleSort}
        isLoading={isLoading}
        onView={handleViewCall}
        onDelete={handleDeleteCall}
      />
      <TablePagination ... />
      <CallDetailsModal call={selectedCall} open={Boolean(selectedCall)} onClose={closeCallModal} />
    </motion.div>
  );
}
```

---

## 4. Checklist for New Feature Hooks

1. Create `src/hooks/use<Feature>.ts` with `'use client';`.
2. Keep all `useState`, `useEffect`, `useRef`, `useCallback`, and `api.*` calls inside the hook — never in `src/app/**` or `src/components/**`.
3. Use `requestIdRef` when effect-driven fetches can overlap with rapid search, filter, or sort changes.
4. Reuse `buildTableQueryString` and `useTablePagination` for paginated tables.
5. Pass `body`, `headers`, and toast options (`showSuccess`, `successMessage`, `errorMessage`) inside the single `options` object of `api.<method>(url, options)`.
6. Return a clean object of derived slices, loading flags, and memoized handlers for the page component.
