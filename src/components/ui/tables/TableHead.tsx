'use client';

import { useEffect, useRef } from 'react';
import { SortButton } from '@/components/ui/sort';
import { useTableSort, type SortDirection } from '@/hooks/useTableSort';
import { cn } from '@/lib/utils';

export interface TableColumnHeader {
  key: string;
  label: string;
  align: string;
  sortKey?: string;
}

interface TableHeadProps {
  columns: readonly TableColumnHeader[];
  onSort?: (sortBy: string | null, sortOrder: SortDirection) => void;
}

export function TableHead({
  columns,
  onSort,
}: TableHeadProps) {
  const { sortBy, sortOrder, toggleSort } = useTableSort();
  const onSortRef = useRef(onSort);
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    onSortRef.current = onSort;
  }, [onSort]);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    onSortRef.current?.(sortBy, sortOrder);
  }, [sortBy, sortOrder]);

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
            {col.sortKey && onSort ? (
              <SortButton
                label={col.label}
                sortKey={col.sortKey}
                activeSortBy={sortBy}
                sortOrder={sortOrder}
                onSort={toggleSort}
              />
            ) : (
              col.label
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
}
