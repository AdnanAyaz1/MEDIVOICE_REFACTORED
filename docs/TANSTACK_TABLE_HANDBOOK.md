# TanStack Table (`@tanstack/react-table`) — Engineering Handbook

**Application:** MediVoice (Next.js App Router `^15.5.20`, React `^19.0.0`, TypeScript `5.7.3`)  
**Package:** `@tanstack/react-table` (`^8.21.3`)  
**Official Documentation:** [TanStack Table v8 Docs](https://tanstack.com/table/v8/docs/introduction)

---

## Table of Contents

- [1. Introduction — Understanding TanStack Table](#1-introduction--understanding-tanstack-table)
- [2. Core Capabilities and Available Methods](#2-core-capabilities-and-available-methods)
- [3. Installation and Environment Setup](#3-installation-and-environment-setup)
- [4. Basic Package Configuration](#4-basic-package-configuration)
- [5. First Working Implementation](#5-first-working-implementation)
- [6. Data and State Management](#6-data-and-state-management)
- [7. Advanced Integration and Real-World Workflows](#7-advanced-integration-and-real-world-workflows)
- [8. Common Errors and Troubleshooting](#8-common-errors-and-troubleshooting)
- [9. Security and Production Considerations](#9-security-and-production-considerations)
- [10. Implementation Checklist](#10-implementation-checklist)
- [11. CODE-CENTRED REPOSITORY IMPLEMENTATION REFERENCE (ACTUAL SOURCE CODE)](#11-code-centred-repository-implementation-reference-actual-source-code)
- [12. Connecting the Entire Architecture](#12-connecting-the-entire-architecture)
- [13. Official Documentation References](#13-official-documentation-references)

---

## 1. Introduction — Understanding TanStack Table

### What `@tanstack/react-table` Is
TanStack Table v8 is a **headless UI table library** for React. Unlike component libraries (e.g., MUI DataGrid or Ant Design Table), it renders **zero HTML markup and zero CSS**. Instead, it provides a TypeScript state engine and row-model pipeline (`useReactTable`) that computes sorted, filtered, paginated, and selected rows while letting your application render any JSX and Tailwind CSS.

### What Problem It Solves
Building data tables by hand quickly leads to duplicated, bug-prone state across every screen:
- Sorting strings, dates, and numbers consistently
- Combining global search with per-column filters
- Tracking row selection across filtered or paginated views
- Toggling column visibility and exporting only visible/filtered rows

### Responsibility Split in MediVoice

| Responsibility | Handled By `@tanstack/react-table` | Handled By MediVoice |
| :--- | :--- | :--- |
| State & Row Models | Sorting, column/global filtering, pagination, visibility, selection | Storing/fetching data (`useKnowledgeDocuments`, API routes) |
| Markup & Styling | None (headless) | `ProductionTable`, `TableHeader`, `TableBody`, `TableToolbar`, `TablePagination` |
| Column Definitions | `ColumnDef<TData, TValue>` contract & `flexRender` | `tableColumn` builder (`src/constants/tableColumn.tsx`) & domain column files |
| Data Export | Exposes `getVisibleLeafColumns()` and `getFilteredRowModel()` | `exportTableToCsv` (`src/lib/table.ts`) |

---

## 2. Core Capabilities, Input/Output Examples & Building On Top

Before looking at MediVoice's full `ProductionTable`, here is each basic TanStack Table element on its own—what it does, a minimal example, its exact **Input → Output**, and how you layer features on top of it.

### 2.1 `useReactTable` + `getCoreRowModel()` (The Foundation)

#### What It Does
Takes your raw `data` array and `columns` definitions and builds the core table instance (`table`) with normalized `HeaderGroup` and `Row` objects.

#### Example
```typescript
const data = [
  { id: 'doc_1', title: 'Clinic Hours', status: 'ready' },
  { id: 'doc_2', title: 'Insurance FAQ', status: 'pending' },
];

const columns = [
  { accessorKey: 'title', header: 'Title' },
  { accessorKey: 'status', header: 'Status' },
];

const table = useReactTable({
  data,
  columns,
  getCoreRowModel: getCoreRowModel(),
});
```

#### Input → Output
- **Input:** `data` (2 plain objects) + `columns` (2 `ColumnDef` objects)
- **Output (`table.getRowModel().rows`):**
```typescript
[
  {
    id: '0', // or 'doc_1' if getRowId: (row) => row.id is passed
    index: 0,
    original: { id: 'doc_1', title: 'Clinic Hours', status: 'ready' },
    getValue: (colId) => (colId === 'title' ? 'Clinic Hours' : 'ready'),
    getVisibleCells: () => [/* Cell for title, Cell for status */],
  },
  {
    id: '1',
    index: 1,
    original: { id: 'doc_2', title: 'Insurance FAQ', status: 'pending' },
    // ...
  },
]
```

---

### 2.2 `ColumnDef` & `flexRender` (Defining & Rendering Cells)

#### What It Does
`ColumnDef` tells TanStack **where to read a value** (`accessorKey` or `accessorFn`) and **how to render it** (`header` and `cell`). `flexRender(componentOrString, context)` safely renders either a plain string or a React function component.

#### Example
```tsx
const columns: ColumnDef<Document, unknown>[] = [
  {
    accessorKey: 'title',
    header: 'Title',
    cell: ({ getValue }) => <strong>{String(getValue())}</strong>,
  },
];

// Inside <tbody>:
{flexRender(cell.column.columnDef.cell, cell.getContext())}
```

#### Input → Output
- **Input:** `cell.getContext()` with `row.original = { id: 'doc_1', title: 'Clinic Hours' }`
- **Output:** `<strong>Clinic Hours</strong>`

---

### 2.3 `getSortedRowModel()` (Adding Sorting on Top)

#### What It Does
Takes the core rows and reorders them based on `state.sorting`.

#### Example
```typescript
const [sorting, setSorting] = useState<SortingState>([]);

const table = useReactTable({
  data,
  columns,
  state: { sorting },
  onSortingChange: setSorting,
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
});
```

#### Input → Output
- **Input:** `data = [{ title: 'Zebra' }, { title: 'Alpha' }]`, `sorting = [{ id: 'title', desc: false }]`
- **Output (`table.getRowModel().rows.map(r => r.original.title)`):** `['Alpha', 'Zebra']`
- **User Click:** Calling `header.column.getToggleSortingHandler()` cycles `false -> 'asc' -> 'desc' -> false`.

---

### 2.4 `getFilteredRowModel()` (Adding Search & Column Filters on Top)

#### What It Does
Filters rows before sorting/pagination using `columnFilters` (per-column) and `globalFilter` (table-wide).

#### Example
```typescript
const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
const [globalFilter, setGlobalFilter] = useState('');

const table = useReactTable({
  data,
  columns,
  state: { columnFilters, globalFilter },
  onColumnFiltersChange: setColumnFilters,
  onGlobalFilterChange: setGlobalFilter,
  getCoreRowModel: getCoreRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
});
```

#### Input → Output
- **Input:** `data` with 3 rows (`ready`, `pending`, `ready`) + `columnFilters = [{ id: 'status', value: 'ready' }]`
- **Output (`table.getFilteredRowModel().rows.length`):** `2` (only the `'ready'` rows remain).

---

### 2.5 `getPaginationRowModel()` (Adding Pagination on Top)

#### What It Does
Slices the filtered + sorted rows into pages of `pageSize` items.

#### Example
```typescript
// Default initialState is { pagination: { pageIndex: 0, pageSize: 10 } }
const table = useReactTable({
  data,
  columns,
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
});
```

#### Input → Output
- **Input:** `25` filtered rows + `pageSize = 10`, `pageIndex = 1` (via `table.nextPage()`)
- **Output:** `table.getRowModel().rows` contains rows **11–20** (`length === 10`), and `table.getPageCount()` returns `3`.

---

### 2.6 `rowSelection` + `getRowId` (Adding Row Selection on Top)

#### What It Does
Tracks which rows are checked in a dictionary `{ [rowId]: true }`.

#### Example
```typescript
const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

const table = useReactTable({
  data,
  columns,
  enableRowSelection: true,
  getRowId: (row) => row.id,
  state: { rowSelection },
  onRowSelectionChange: setRowSelection,
  getCoreRowModel: getCoreRowModel(),
});
```

#### Input → Output
- **Input:** User checks the checkbox on row `{ id: 'doc_2', title: 'Insurance FAQ' }` (`row.getToggleSelectedHandler()`).
- **Output (`rowSelection`):** `{ doc_2: true }`.

---

### 2.7 How to Build on Top of These Primitives

Notice how every feature is just **one state slice + one row model** added to `useReactTable`. In MediVoice, we layer them in 4 clean steps:

```text
Layer 1 (TanStack Primitives)
  useReactTable + getCoreRowModel + getSortedRowModel + getFilteredRowModel + getPaginationRowModel
        |
        v
Layer 2 (Shared Hook: src/hooks/useProductionTable.ts)
  Bundles all 5 state slices + 6 row models + CSV export into one reusable hook
        |
        v
Layer 3 (Declarative Columns: src/constants/tableColumn.tsx)
  Turns raw ColumnDef objects into reusable factories:
  tableColumn.select(), .text(), .badge(), .date(), .custom(), .actions()
        |
        v
Layer 4 (Pure UI Shell: ProductionTable + DocumentsTable)
  Renders TableToolbar + TableHeader + TableBody + TablePagination with MediVoice Tailwind styles
```

Because each layer only depends on the layer below it, adding a new table in MediVoice takes **two small files**: a column definition file (e.g. `documentColumns.tsx`) and a ~25-line table wrapper (`DocumentsTable.tsx`).

---

## 3. Installation and Environment Setup

### Required Package
From `package.json`:
```json
"@tanstack/react-table": "^8.21.3"
```

Install command (already installed in this repository):
```bash
npm install @tanstack/react-table
```

### Version & Framework Compatibility
- **React `^19.0.0` & Next.js `^15.5.20`:** `@tanstack/react-table` v8 uses React hooks (`useState`, `useReactTable`), so every component calling `useProductionTable` or rendering `table` helpers **must** have `'use client';` at the top of the file.
- **Environment Variables:** None. `@tanstack/react-table` is a pure client-side/in-memory library with no API keys, secrets, or server-side configuration.

---

## 4. Basic Package Configuration

In MediVoice, TanStack Table is configured across three core files before any feature table uses it:

1. **`src/hooks/useProductionTable.ts`**  
   - **What:** Encapsulates `useReactTable`, all 5 controlled state slices (`sorting`, `columnFilters`, `columnVisibility`, `rowSelection`, `globalFilter`), row models, and CSV export.  
   - **Why:** Keeps TanStack Table state out of JSX components (`clean-architecture-standards`).  
   - **How:** Accepts `{ data, columns, getRowId }` and returns `{ table, selectedCount, totalRows, pageCount, handleExport }`.

2. **`src/constants/tableColumn.tsx`**  
   - **What:** Declarative factory object (`tableColumn`) with 7 builders: `select`, `text`, `badge`, `date`, `duration`, `custom`, `actions`.  
   - **Why:** Guarantees consistent styling, UTC date formatting (`formatDate`, `formatTime`), and sorting/filtering defaults across all tables.  
   - **How:** Each builder returns a valid TanStack `ColumnDef<T, unknown>`.

3. **`src/lib/table.ts`**  
   - **What:** Pure utility functions `exportTableToCsv` and `getPaginationPageIndices`.  
   - **Why:** Decouples browser Blob/CSV download mechanics from hooks and UI.

---

## 5. First Working Implementation

Here is the complete runtime lifecycle for the Knowledge Base `DocumentsTable`:

```text
GET /api/documents (Prisma Document + DocumentChunk)
  |
  v
useKnowledgeDocuments()  [src/hooks/useKnowledgeDocuments.ts]
  |  documents: Document[]
  v
DocumentsTable           [src/components/dashboard/knowledge/DocumentsTable.tsx]
  |  columns = useMemo(() => getDocumentColumns({ onView, onDelete }), [onView, onDelete])
  v
ProductionTable          [src/components/dashboard/table/ProductionTable.tsx]
  |  calls useProductionTable({ data, columns, getRowId })
  v
useReactTable()          [@tanstack/react-table]
  |  returns `table` instance
  +---> TableToolbar     (search, column visibility, CSV export)
  +---> TableHeader      (flexRender headers, SortIcon, ColumnFilterDropdown)
  +---> TableBody        (flexRender cells, row selection, TableEmptyState)
  +---> TablePagination  (pageSize select, first/prev/next/last buttons)
```

---

## 6. Data and State Management

### Client-Side Row Models (Current Architecture)
MediVoice currently loads the clinic's dataset (e.g., `GET /api/documents`) into memory and lets TanStack Table handle:
- **Sorting:** Controlled via `sorting: SortingState` (`[{ id: 'createdAt', desc: true }]`).
- **Column Filtering:** Controlled via `columnFilters: ColumnFiltersState` (`[{ id: 'status', value: 'ready' }]`).
- **Global Search:** Controlled via `globalFilter: string` when no `searchKey` column is targeted.
- **Row Selection:** Controlled via `rowSelection: RowSelectionState` (`Record<string, boolean>`), keyed by `getRowId` when provided.
- **Column Visibility:** Controlled via `columnVisibility: VisibilityState` (`Record<string, boolean>`).

### Scaling to Server-Side Pagination / Filtering (Future)
If a clinic grows to thousands of records, TanStack Table supports `manualPagination: true`, `manualSorting: true`, and `manualFiltering: true` with `pageCount` passed from the API—without changing `DocumentsTable` or `tableColumn`.

---

## 7. Advanced Integration and Real-World Workflows

1. **Per-Column Filter Dropdowns (`ColumnFilterDropdown`):**  
   Passing `columnFilterConfigs={DOCUMENT_COLUMN_FILTERS}` to `ProductionTable` matches `cfg.columnId === header.column.id` in `TableHeader.tsx` and attaches a filter dropdown calling `column.setFilterValue(value)`.
2. **Column Visibility Toggle (`TableToolbar`):**  
   Iterates `table.getAllLeafColumns().filter((col) => col.getCanHide())` and binds `col.getIsVisible()` / `col.getToggleVisibilityHandler()`. Columns like `select` and `actions` set `enableHiding: false` so they cannot be hidden.
3. **Filtered CSV Export (`useProductionTable.handleExport`):**  
   Reads `table.getVisibleLeafColumns()` and `table.getFilteredRowModel().rows`, ensuring the exported CSV respects active search, column filters, and hidden columns.

---

## 8. Common Errors and Troubleshooting

### 8.1 Infinite Re-Renders or Resetting Table State
- **Cause:** Passing an inline array for `columns` or recreating `getDocumentColumns(...)` on every render without `useMemo`.
- **Fix:** Always memoize columns (`useMemo(() => getDocumentColumns({ onView, onDelete }), [onView, onDelete])`) and stabilize callbacks with `useCallback`.

### 8.2 `TypeError: Cannot read properties of undefined (reading 'getFilterValue')`
- **Cause:** Rendering `ColumnFilterDropdown` when `column` is `undefined` (e.g., mismatched props during HMR or missing column lookup).
- **Fix:** `ColumnFilterDropdown.tsx` guards `column?.getFilterValue()` and returns `null` if `!column`.

### 8.3 Row Selection Jumps to Wrong Row After Upload/Delete
- **Cause:** Omitting `getRowId` causes TanStack Table to key `rowSelection` by array index (`"0"`, `"1"`). Prepending a new document shifts every index.
- **Fix:** Always pass `getRowId={(row) => row.id}` as done in `DocumentsTable.tsx`, `CallsTable.tsx`, and `PatientsTable.tsx`.

### 8.4 Search Input Does Nothing
- **Cause:** `searchKey` does not match the `id` or `accessorKey` in the column definition.
- **Fix:** Verify `table.getColumn(searchKey)` exists (e.g., `searchKey="title"` matches `id: 'title'` / `accessorKey: 'title'` in `documentColumns.tsx`).

---

## 9. Security and Production Considerations

- **XSS Protection:** React automatically escapes primitive values rendered inside `flexRender`. Never use `dangerouslySetInnerHTML` inside `tableColumn.custom` renderers for user-uploaded document titles or previews.
- **Tenant Data Isolation:** TanStack Table runs in the browser and filters only what is sent to it. Always enforce clinic/tenant isolation on the server (e.g. `getClinicAdmin()` + `where: { clinicId: clinic.id }` in `GET /api/documents`).
- **CSV Formula Injection:** `exportTableToCsv` currently quotes commas, quotes, and newlines, but does not prefix cells starting with `=`, `+`, `-`, or `@`. If exporting untrusted user text to Excel, sanitize leading formula characters (see Section 11).

---

## 10. Implementation Checklist

- [x] `@tanstack/react-table` (`^8.21.3`) installed in `package.json`
- [x] Shared state & row-model hook in `src/hooks/useProductionTable.ts`
- [x] Declarative column builder in `src/constants/tableColumn.tsx`
- [x] Pure UI table sub-components in `src/components/dashboard/table/`
- [x] Feature tables (`DocumentsTable`, `AppointmentsTable`, `CallsTable`, `PatientsTable`) memoize columns via `useMemo`
- [x] Stable `getRowId={(row) => row.id}` passed on entity tables
- [ ] Sanitize CSV formula prefixes in `src/lib/table.ts` (recommended improvement)
- [ ] Replace `ColumnDef<TData, any>` with `ColumnDef<TData, unknown>` in `src/types/table.ts` and `src/types/dashboard.ts`

---

## 11. CODE-CENTRED REPOSITORY IMPLEMENTATION REFERENCE (ACTUAL SOURCE CODE)

### File 1: `src/hooks/useProductionTable.ts`

#### 1. Concept and Purpose
Centralizes all TanStack Table state (`sorting`, `columnFilters`, `columnVisibility`, `rowSelection`, `globalFilter`), row models, derived counts, and CSV export so table UI components remain pure presentation.

#### 2. Package-Side Expectations
`@tanstack/react-table` expects stable `data` and `columns` references, matching `state` + `on*Change` pairs for controlled state, and row-model factory functions for each enabled feature.

#### 3. Your Implementation (Verbatim)
```typescript
'use client';

import { useState, useCallback } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  type SortingState,
  type ColumnFiltersState,
  type VisibilityState,
  type RowSelectionState,
} from '@tanstack/react-table';
import { exportTableToCsv } from '@/lib/table';
import type { UseProductionTableProps, UseProductionTableReturn } from '@/types';

export function useProductionTable<TData>({
  data,
  columns,
  getRowId,
}: UseProductionTableProps<TData>): UseProductionTableReturn<TData> {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = useState('');

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      globalFilter,
    },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getRowId,
  });

  const selectedCount = Object.keys(rowSelection).length;
  const totalRows = table.getFilteredRowModel().rows.length;
  const pageCount = table.getPageCount();

  const handleExport = useCallback(() => {
    const headers = table.getVisibleLeafColumns().map((col) => col.id);
    const rows = table.getFilteredRowModel().rows.map((row) =>
      row.getVisibleCells().map((cell) => cell.getValue() as string | number | boolean | null)
    );
    exportTableToCsv(headers, rows, 'table-export.csv');
  }, [table]);

  return {
    table,
    selectedCount,
    totalRows,
    pageCount,
    handleExport,
  };
}
```

#### 4. How It Works
- Lines 25–29 declare five controlled React state slices.
- Lines 31–54 initialize `useReactTable` with all six row models and `enableRowSelection: true`.
- Lines 56–58 derive `selectedCount`, `totalRows` (post-filter), and `pageCount`.
- Lines 60–66 extract visible leaf column IDs and filtered row cell values for CSV download.

#### 5. Actual Data Flow
```text
ProductionTable props (data, columns, getRowId)
  -> useProductionTable()
  -> useReactTable()
  -> returns { table, selectedCount, totalRows, pageCount, handleExport }
```

#### 6. Additional Capabilities
`getFacetedRowModel` and `getFacetedUniqueValues` are enabled on `table`, allowing future filter dropdowns to read `column.getFacetedUniqueValues()` dynamically instead of static `TableFilterConfig` arrays.

---

### File 2: `src/components/dashboard/table/ProductionTable.tsx`

#### 1. Concept and Purpose
Top-level table orchestrator that wires `useProductionTable` to `TableToolbar`, `TableHeader`, `TableBody`, and `TablePagination`.

#### 2. Package-Side Expectations
Passes the `table` instance down to child rendering components; does not call TanStack APIs directly in JSX.

#### 3. Your Implementation (Verbatim)
```tsx
'use client';

import { cn } from '@/lib/utils';
import { useProductionTable } from '@/hooks/useProductionTable';
import { TableToolbar } from './TableToolbar';
import { TableHeader } from './TableHeader';
import { TableBody } from './TableBody';
import { TablePagination } from './TablePagination';
import type { ProductionTableProps } from '@/types';

export function ProductionTable<TData>({
  columns,
  data,
  searchPlaceholder,
  searchKey,
  onRowClick,
  emptyMessage,
  emptyIcon,
  toolbar,
  columnFilterConfigs,
  className,
  getRowId,
}: ProductionTableProps<TData>) {
  const {
    table,
    selectedCount,
    totalRows,
    pageCount,
    handleExport,
  } = useProductionTable({
    data,
    columns,
    getRowId,
  });

  return (
    <div className={cn('space-y-4', className)}>
      <TableToolbar
        table={table}
        searchKey={searchKey}
        searchPlaceholder={searchPlaceholder}
        selectedCount={selectedCount}
        totalRows={totalRows}
        onExport={handleExport}
        toolbar={toolbar}
      />

      <div className="rounded-2xl border border-[rgba(13,148,136,0.06)] bg-white/80 backdrop-blur-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-full">
            <TableHeader
              table={table}
              columnFilterConfigs={columnFilterConfigs}
            />
            <TableBody
              table={table}
              columnsLength={columns.length}
              onRowClick={onRowClick}
              emptyMessage={emptyMessage}
              emptyIcon={emptyIcon}
            />
          </table>
        </div>
      </div>

      <TablePagination
        table={table}
        pageCount={pageCount}
      />
    </div>
  );
}
```

---

### File 3: `src/components/dashboard/table/TableHeader.tsx`

#### 1. Concept and Purpose
Renders `<thead>` from TanStack's `table.getHeaderGroups()`, wiring sort toggles (`SortIcon`) and optional `ColumnFilterDropdown` controls.

#### 2. Your Implementation (Verbatim)
```tsx
'use client';

import { flexRender } from '@tanstack/react-table';
import { SortIcon } from './SortIcon';
import { ColumnFilterDropdown } from './ColumnFilterDropdown';
import { cn } from '@/lib/utils';
import type { TableHeaderProps } from '@/types';

export function TableHeader<TData>({
  table,
  columnFilterConfigs,
}: TableHeaderProps<TData>) {
  return (
    <thead className="bg-slate-50/80 border-b border-slate-100">
      {table.getHeaderGroups().map((headerGroup) => (
        <tr key={headerGroup.id}>
          {headerGroup.headers.map((header) => {
            const canSort = header.column.getCanSort();
            const filterConfig = columnFilterConfigs?.find(
              (cfg) => cfg.columnId === header.column.id
            );

            return (
              <th
                key={header.id}
                style={{ width: header.getSize() !== 150 ? header.getSize() : undefined }}
                className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 select-none whitespace-nowrap"
              >
                {header.isPlaceholder ? null : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                      className={cn(
                        'group inline-flex items-center gap-1.5 text-left',
                        canSort ? 'cursor-pointer hover:text-slate-800' : 'cursor-default'
                      )}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {canSort && <SortIcon direction={header.column.getIsSorted()} />}
                    </button>

                    {filterConfig && (
                      <ColumnFilterDropdown
                        column={header.column}
                        label={filterConfig.label}
                        options={filterConfig.options}
                      />
                    )}
                  </div>
                )}
              </th>
            );
          })}
        </tr>
      ))}
    </thead>
  );
}
```

---

### File 4: `src/components/dashboard/table/TableBody.tsx`

#### 1. Concept and Purpose
Renders visible rows from `table.getRowModel().rows` or `TableEmptyState` when zero rows match.

#### 2. Your Implementation (Verbatim)
```tsx
'use client';

import { flexRender } from '@tanstack/react-table';
import { TableEmptyState } from './TableEmptyState';
import { cn } from '@/lib/utils';
import type { TableBodyProps } from '@/types';

export function TableBody<TData>({
  table,
  columnsLength,
  onRowClick,
  emptyMessage,
  emptyIcon,
}: TableBodyProps<TData>) {
  const rows = table.getRowModel().rows;

  if (rows.length === 0) {
    return (
      <tbody>
        <TableEmptyState
          colSpan={columnsLength}
          message={emptyMessage}
          icon={emptyIcon}
        />
      </tbody>
    );
  }

  return (
    <tbody className="divide-y divide-slate-100/80">
      {rows.map((row) => (
        <tr
          key={row.id}
          onClick={onRowClick ? () => onRowClick(row.original) : undefined}
          className={cn(
            'transition-colors',
            row.getIsSelected() ? 'bg-[rgba(13,148,136,0.04)]' : 'hover:bg-slate-50/70',
            onRowClick && 'cursor-pointer'
          )}
        >
          {row.getVisibleCells().map((cell) => (
            <td key={cell.id} className="px-4 py-3 text-sm text-slate-700 align-middle">
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}
```

---

### File 5: `src/components/dashboard/table/TableToolbar.tsx`

#### 1. Concept and Purpose
Provides search input (targeted to `searchKey` column or global filter), selection count, column visibility toggle menu, and CSV export trigger.

#### 2. Your Implementation (Verbatim)
```tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, Download, Columns3, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TableToolbarProps } from '@/types';

export function TableToolbar<TData>({
  table,
  searchKey,
  searchPlaceholder = 'Search...',
  selectedCount,
  totalRows,
  onExport,
  toolbar,
}: TableToolbarProps<TData>) {
  const [columnsOpen, setColumnsOpen] = useState(false);
  const columnsRef = useRef<HTMLDivElement>(null);

  const searchColumn = searchKey ? table.getColumn(searchKey) : undefined;
  const searchValue = searchColumn
    ? ((searchColumn.getFilterValue() as string) ?? '')
    : (table.getState().globalFilter as string) ?? '';

  const handleSearchChange = (value: string) => {
    if (searchColumn) {
      searchColumn.setFilterValue(value || undefined);
    } else {
      table.setGlobalFilter(value);
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (columnsRef.current && !columnsRef.current.contains(e.target as Node)) {
        setColumnsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 flex-1 min-w-[220px]">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full h-9 pl-9 pr-8 rounded-xl border border-slate-200 bg-white/90 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#0d9488] focus:ring-2 focus:ring-[rgba(13,148,136,0.1)] outline-none transition-all"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <span className="text-xs text-slate-500">
          {selectedCount > 0 ? `${selectedCount} of ${totalRows} selected` : `${totalRows} total`}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {toolbar}

        <div ref={columnsRef} className="relative">
          <button
            type="button"
            onClick={() => setColumnsOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <Columns3 className="w-3.5 h-3.5 text-slate-500" />
            Columns
          </button>

          {columnsOpen && (
            <div className="absolute right-0 mt-1.5 w-44 rounded-xl bg-white border border-slate-200 shadow-lg py-1.5 z-30">
              {table
                .getAllLeafColumns()
                .filter((col) => col.getCanHide())
                .map((col) => (
                  <label
                    key={col.id}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 cursor-pointer capitalize"
                  >
                    <input
                      type="checkbox"
                      checked={col.getIsVisible()}
                      onChange={col.getToggleVisibilityHandler()}
                      className="w-3.5 h-3.5 rounded border-slate-300 text-[#0d9488] focus:ring-[#0d9488]"
                    />
                    {typeof col.columnDef.header === 'string' ? col.columnDef.header : col.id}
                  </label>
                ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onExport}
          disabled={totalRows === 0}
          className={cn(
            'inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-slate-200 bg-white text-xs font-medium transition-colors',
            totalRows > 0
              ? 'text-slate-700 hover:bg-slate-50'
              : 'text-slate-300 cursor-not-allowed'
          )}
        >
          <Download className="w-3.5 h-3.5" />
          Export
        </button>
      </div>
    </div>
  );
}
```

---

### File 6: `src/components/dashboard/table/ColumnFilterDropdown.tsx`

#### 1. Concept and Purpose
Renders a per-column filter dropdown inside `TableHeader` bound to `column.getFilterValue()` and `column.setFilterValue()`.

#### 2. Your Implementation (Verbatim)
```tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { Filter } from 'lucide-react';
import type { Column } from '@tanstack/react-table';
import { cn } from '@/lib/utils';
import type { TableFilterOption } from '@/types';

interface ColumnFilterDropdownProps<TData> {
  column?: Column<TData, unknown>;
  label: string;
  options: TableFilterOption[];
}

export function ColumnFilterDropdown<TData>({
  column,
  label,
  options,
}: ColumnFilterDropdownProps<TData>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeValue = column?.getFilterValue() as string | undefined;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!column) return null;

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        title={`Filter ${label}`}
        className={cn(
          'p-1 rounded-md transition-colors',
          activeValue
            ? 'text-[#0d9488] bg-[rgba(13,148,136,0.1)]'
            : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
        )}
      >
        <Filter className="w-3 h-3" />
      </button>

      {open && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute right-0 mt-1.5 w-44 rounded-xl bg-white border border-slate-200 shadow-lg py-1.5 z-30"
        >
          <button
            type="button"
            onClick={() => {
              column.setFilterValue(undefined);
              setOpen(false);
            }}
            className={cn(
              'w-full text-left px-3 py-1.5 text-xs transition-colors',
              !activeValue ? 'font-semibold text-[#0d9488] bg-[rgba(13,148,136,0.06)]' : 'text-slate-600 hover:bg-slate-50'
            )}
          >
            All {label}
          </button>
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                column.setFilterValue(opt.value);
                setOpen(false);
              }}
              className={cn(
                'w-full text-left px-3 py-1.5 text-xs transition-colors',
                activeValue === opt.value
                  ? 'font-semibold text-[#0d9488] bg-[rgba(13,148,136,0.06)]'
                  : 'text-slate-600 hover:bg-slate-50'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
```

---

### File 7: `src/components/dashboard/table/TablePagination.tsx`

#### 1. Concept and Purpose
Renders page-size selector (`10`, `20`, `50`) and navigation buttons bound to TanStack's `table.previousPage()`, `table.nextPage()`, and `table.setPageIndex()`.

#### 2. Your Implementation (Verbatim)
```tsx
'use client';

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TablePaginationProps } from '@/types';

export function TablePagination<TData>({
  table,
  pageCount,
}: TablePaginationProps<TData>) {
  const { pageIndex, pageSize } = table.getState().pagination;
  const canPrev = table.getCanPreviousPage();
  const canNext = table.getCanNextPage();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-1">
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <span>Rows per page</span>
        <select
          value={pageSize}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
          className="h-8 px-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none focus:border-[#0d9488]"
        >
          {[10, 20, 50].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-500 mr-1">
          Page {pageCount === 0 ? 0 : pageIndex + 1} of {pageCount}
        </span>

        <button
          type="button"
          onClick={() => table.setPageIndex(0)}
          disabled={!canPrev}
          className={cn(
            'p-1.5 rounded-lg border border-slate-200 bg-white transition-colors',
            canPrev ? 'text-slate-700 hover:bg-slate-50' : 'text-slate-300 cursor-not-allowed'
          )}
          aria-label="First page"
        >
          <ChevronsLeft className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => table.previousPage()}
          disabled={!canPrev}
          className={cn(
            'p-1.5 rounded-lg border border-slate-200 bg-white transition-colors',
            canPrev ? 'text-slate-700 hover:bg-slate-50' : 'text-slate-300 cursor-not-allowed'
          )}
          aria-label="Previous page"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => table.nextPage()}
          disabled={!canNext}
          className={cn(
            'p-1.5 rounded-lg border border-slate-200 bg-white transition-colors',
            canNext ? 'text-slate-700 hover:bg-slate-50' : 'text-slate-300 cursor-not-allowed'
          )}
          aria-label="Next page"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => table.setPageIndex(Math.max(0, pageCount - 1))}
          disabled={!canNext}
          className={cn(
            'p-1.5 rounded-lg border border-slate-200 bg-white transition-colors',
            canNext ? 'text-slate-700 hover:bg-slate-50' : 'text-slate-300 cursor-not-allowed'
          )}
          aria-label="Last page"
        >
          <ChevronsRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
```

---

### File 8: `src/constants/tableColumn.tsx` (Excerpt — `select`, `badge`, `date`, `custom`, `actions`)

#### 1. Concept and Purpose
Declarative `ColumnDef<T, unknown>` factory methods so feature tables never repeat checkbox, badge, date, or dropdown-action boilerplate.

#### 2. Key Patterns in `tableColumn`
- `select<T>()`: Binds `table.getIsAllPageRowsSelected()` / `table.getToggleAllPageRowsSelectedHandler()` and `row.getIsSelected()` / `row.getToggleSelectedHandler()`.
- `badge<T>()`: Sets `filterFn: options.filterable ? 'equals' : undefined`.
- `date<T>()`: Uses `sortingFn: 'datetime'` and formats via `formatDate` / `formatTime`.
- `custom<T>()`: Exposes `id`, `accessorKey`, `enableSorting`, `filterFn`, and `cell: ({ row }) => options.render(row.original)`.
- `actions<T>()`: Sets `enableSorting: false` and `enableHiding: false`.

---

### File 9: `src/components/dashboard/knowledge/DocumentsTable.tsx`

#### 1. Concept and Purpose
Feature-level table for Knowledge Base documents.

#### 2. Your Implementation (Verbatim)
```tsx
'use client';

import { useMemo } from 'react';
import { FileText } from 'lucide-react';
import { ProductionTable } from '@/components/dashboard/table';
import { getDocumentColumns } from './documentColumns';
import { DOCUMENT_COLUMN_FILTERS } from '@/constants';
import type { DocumentsTableProps } from '@/types';

export function DocumentsTable({
  documents,
  onView,
  onDelete,
}: DocumentsTableProps) {
  const columns = useMemo(
    () => getDocumentColumns({ onView, onDelete }),
    [onView, onDelete]
  );

  return (
    <ProductionTable
      data={documents}
      columns={columns}
      searchKey="title"
      searchPlaceholder="Search documents..."
      columnFilterConfigs={DOCUMENT_COLUMN_FILTERS}
      emptyMessage="No documents yet."
      emptyIcon={<FileText className="w-8 h-8" />}
      getRowId={(row) => row.id}
    />
  );
}
```

---

### Potential Improvements (Critical Code Review)

1. **Eliminate `any` in `src/types/table.ts` & `src/types/dashboard.ts`**  
   - **Current implementation:** `UseProductionTableProps` and `ProductionTableProps` declare `columns: ColumnDef<TData, any>[]`, which triggers `@typescript-eslint/no-explicit-any` warnings.  
   - **Why it matters:** `tableColumn` already returns `ColumnDef<T, unknown>`, so `any` weakens type safety unnecessarily.  
   - **Recommended implementation:**
     ```typescript
     columns: ColumnDef<TData, unknown>[];
     ```
   - **Why the correction works:** Matches `tableColumn` return types and satisfies strict ESLint `@typescript-eslint/no-explicit-any`.

2. **Sanitize CSV Cells Against Formula Injection in `src/lib/table.ts`**  
   - **Current implementation:** `exportTableToCsv` escapes commas, quotes, and newlines, but leaves leading `=`, `+`, `-`, `@` characters unprefixed.  
   - **Why it matters:** Opening exported CSVs containing user-uploaded document titles in Excel could evaluate formulas.  
   - **Recommended implementation:**
     ```typescript
     const raw = String(val);
     const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
     ```
   - **Why the correction works:** Prefixing with `'` neutralizes spreadsheet formula execution while preserving readable text.

3. **Remove Stale `ColumnFilterDropdownProps` in `src/types/dashboard.ts`**  
   - **Current implementation:** `src/types/dashboard.ts` still exports an unused `ColumnFilterDropdownProps` interface with `{ value, onChange }` from an older table design.  
   - **Why it matters:** Can mislead developers into passing `{ value, onChange }` instead of `{ column, label, options }`.  
   - **Recommended implementation:** Consolidate `ColumnFilterDropdownProps` into `src/types/table.ts` matching `{ column?: Column<TData, unknown>; label: string; options: TableFilterOption[] }`.

---

## 12. Connecting the Entire Architecture

```text
PostgreSQL (Document + DocumentChunk)
  -> GET /api/documents (getClinicAdmin + Prisma)
  -> useKnowledgeDocuments (fetch, state, upload mutation)
  -> KnowledgePage (PageHeader + DocumentsTable + UploadDocumentModal)
  -> DocumentsTable (useMemo(getDocumentColumns))
  -> ProductionTable -> useProductionTable -> @tanstack/react-table
  -> TableToolbar / TableHeader / TableBody / TablePagination
```

- **Backend owns:** Authentication (`getClinicAdmin`), tenant filtering (`clinicId`), persistence (`Prisma`).
- **Hooks own:** Data fetching (`useKnowledgeDocuments`), form validation (`useUploadDocumentForm`), TanStack state (`useProductionTable`).
- **UI owns:** Pure rendering (`ProductionTable`, `TableHeader`, `TableBody`, `TableToolbar`, `TablePagination`).

---

## 13. Official Documentation References

- [TanStack Table v8 Introduction](https://tanstack.com/table/v8/docs/introduction)
- [useReactTable & Table API](https://tanstack.com/table/v8/docs/api/core/table)
- [ColumnDefs Guide](https://tanstack.com/table/v8/docs/guide/column-defs)
- [Sorting Guide](https://tanstack.com/table/v8/docs/guide/sorting)
- [Column Filtering Guide](https://tanstack.com/table/v8/docs/guide/column-filtering)
- [Pagination Guide](https://tanstack.com/table/v8/docs/guide/pagination)
- [Row Selection Guide](https://tanstack.com/table/v8/docs/guide/row-selection)
