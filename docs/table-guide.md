# Basic Table Guide & Snapshot

This document captures the minimal, clean table architecture used in MediVoice (no sorting, pagination, or row-action wiring required at the base layer), using the **Calls** page as the reference snapshot. See [basic-hook-guide.md](./basic-hook-guide.md) for the corresponding hook doc.

---

## Architecture Overview

1. **Column Definitions (`src/constants/`)** — Static array of `{ key, label, align }`.
2. **Custom Hook (`src/hooks/`)** — Fetches the list from the API and returns `{ items, isLoading, fetchItems }`.
3. **Table Component (`src/components/dashboard/...`)** — Pure UI composition using `TableContainer`, `TableHead`, `TableBody`, and `TableCell`.
4. **Page (`src/app/dashboard/.../page.tsx`)** — Connects the hook to the UI components (`SearchBar`, `TableFilter`, `*Table`).

---

## Table Primitives

### `src/components/ui/tables/TableContainer.tsx`

```tsx
'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TableContainerProps {
  children: ReactNode;
  className?: string;
}

export function TableContainer({ children, className }: TableContainerProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[rgba(13,148,136,0.06)] bg-white/80 backdrop-blur-sm overflow-hidden',
        className
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-full">{children}</table>
      </div>
    </div>
  );
}
```

### `src/components/ui/tables/TableHead.tsx`

```tsx
'use client';

import { cn } from '@/lib/utils';

export interface TableColumnHeader {
  key: string;
  label: string;
  align: string;
}

interface TableHeadProps {
  columns: readonly TableColumnHeader[];
}

export function TableHead({ columns }: TableHeadProps) {
  return (
    <thead className="bg-slate-50/80 border-b border-slate-100">
      <tr>
        {columns.map((col) => (
          <th
            key={col.key}
            className={cn(
              'px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500',
              col.align
            )}
          >
            {col.label}
          </th>
        ))}
      </tr>
    </thead>
  );
}
```

### `src/components/ui/tables/TableBody.tsx`

```tsx
'use client';

import type { ReactNode } from 'react';
import { TableSkeletonRows } from '@/components/skeletons';
import { TableEmptyState } from './TableEmptyState';

interface TableBodyProps<T> {
  items: T[];
  colSpan: number;
  isLoading?: boolean;
  skeletonRows?: number;
  emptyMessage?: string;
  emptyIcon?: ReactNode;
  getKey: (item: T, index: number) => string;
  renderRow: (item: T, index: number) => ReactNode;
}

export function TableBody<T>({
  items,
  colSpan,
  isLoading = false,
  skeletonRows = 5,
  emptyMessage,
  emptyIcon,
  getKey,
  renderRow,
}: TableBodyProps<T>) {
  return (
    <tbody className="divide-y divide-slate-100/80">
      {isLoading ? (
        <TableSkeletonRows columns={colSpan} rowCount={skeletonRows} />
      ) : items.length === 0 ? (
        <TableEmptyState colSpan={colSpan} message={emptyMessage} icon={emptyIcon} />
      ) : (
        items.map((item, index) => (
          <tr key={getKey(item, index)} className="hover:bg-slate-50/70 transition-colors">
            {renderRow(item, index)}
          </tr>
        ))
      )}
    </tbody>
  );
}
```

### `src/components/ui/tables/TableCell.tsx`

```tsx
'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TableCellProps {
  children: ReactNode;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

const alignClasses = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
} as const;

export function TableCell({ children, align = 'left', className }: TableCellProps) {
  return (
    <td className={cn('px-4 py-3 text-sm text-slate-700', alignClasses[align], className)}>
      {children}
    </td>
  );
}
```

---

## Snapshot: Most Basic Table Implementation (`Calls`)

### 1. Column Definitions (`src/constants/calls.ts`)

```ts
const alignOptions = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
};

export const CALLS_TABLE_COLUMNS = [
  { key: 'caller', label: 'Caller', align: alignOptions.left },
  { key: 'summary', label: 'Summary', align: alignOptions.left },
  { key: 'outcome', label: 'Outcome', align: alignOptions.left },
  { key: 'duration', label: 'Duration', align: alignOptions.left },
  { key: 'date', label: 'Date', align: alignOptions.left },
  { key: 'actions', label: 'Actions', align: alignOptions.right },
] as const;
```

### 2. Custom Hook (`src/hooks/useCalls.ts`)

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

### 3. Table Component (`src/components/dashboard/calls/CallsTable.tsx`)

```tsx
'use client';

import { Phone } from 'lucide-react';
import { CALLS_TABLE_COLUMNS, CALL_OUTCOME_CONFIG } from '@/constants';
import { formatDate, formatDuration, formatTime } from '@/lib/utils';
import type { CallsTableProps } from '@/types';
import { StatusBadge } from '@/components/ui/tables/StatusBadge';
import { TableBody } from '@/components/ui/tables/TableBody';
import { TableCell } from '@/components/ui/tables/TableCell';
import { TableContainer } from '@/components/ui/tables/TableContainer';
import { TableHead } from '@/components/ui/tables/TableHead';
import { TableRowActions } from '@/components/ui/tables/TableRowActions';

export function CallsTable({
  calls,
  isLoading = false,
  onView,
  onDelete,
}: CallsTableProps) {
  return (
    <TableContainer>
      <TableHead columns={CALLS_TABLE_COLUMNS} />

      <TableBody
        items={calls}
        colSpan={CALLS_TABLE_COLUMNS.length}
        isLoading={isLoading}
        emptyMessage="No calls yet."
        emptyIcon={<Phone className="w-6 h-6 text-slate-300" />}
        getKey={(call) => call.id}
        renderRow={(call) => {
          const outcomeConfig =
            CALL_OUTCOME_CONFIG[call.outcome] ?? CALL_OUTCOME_CONFIG.completed;

          return (
            <>
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(13,148,136,0.06)] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-[#0d9488]" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 text-sm">
                      {call.patientName || 'Unknown Patient'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {call.patientPhone}
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell>
                <p className="text-xs text-slate-500 line-clamp-2 max-w-md">
                  {call.summary || 'No summary available.'}
                </p>
              </TableCell>

              <TableCell>
                <StatusBadge
                  label={outcomeConfig.label}
                  className={outcomeConfig.className}
                  dotClass={outcomeConfig.dotClass}
                />
              </TableCell>

              <TableCell>
                <span className="text-xs font-medium text-slate-700">
                  {formatDuration(call.duration)}
                </span>
              </TableCell>

              <TableCell>
                <div>
                  <p className="text-xs font-medium text-slate-700">
                    {formatDate(call.createdAt)}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {formatTime(call.createdAt)}
                  </p>
                </div>
              </TableCell>

              <TableCell align="right">
                <TableRowActions
                  onView={onView ? () => onView(call) : undefined}
                  onDelete={onDelete ? () => onDelete(call) : undefined}
                />
              </TableCell>
            </>
          );
        }}
      />
    </TableContainer>
  );
}
```

### 4. Page Composition (`src/app/dashboard/calls/page.tsx`)

```tsx
'use client';

import { motion } from 'framer-motion';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { CallsTable } from '@/components/dashboard/calls';
import { TableFilter } from '@/components/ui/filter';
import { SearchBar } from '@/components/ui/search';
import {
  CALLS_PAGE_VARIANTS,
  CALL_COLUMN_FILTERS,
} from '@/constants/calls';
import { useCalls } from '@/hooks/useCalls';

export default function CallsPage() {
  const { calls, isLoading } = useCalls();

  return (
    <motion.div
      className="space-y-6"
      variants={CALLS_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Call Logs"
        description="Review AI receptionist call transcripts, summaries, and outcomes."
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar placeholder="Search calls..." />

        <TableFilter
          label="Outcome"
          options={CALL_COLUMN_FILTERS[0].options}
        />

        <TableFilter
          label="Sentiment"
          options={CALL_COLUMN_FILTERS[1].options}
        />
      </div>

      <CallsTable
        calls={calls}
        isLoading={isLoading}
      />
    </motion.div>
  );
}
```
