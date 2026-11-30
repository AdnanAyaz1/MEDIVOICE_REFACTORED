'use client';

import { useTableHeadSort } from '@/hooks';
import { cn } from '@/lib/utils';
import type { TableHeadProps } from '@/types';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';

export function TableHead({ columns }: TableHeadProps) {
  const { activeSortBy, activeSortOrder, handleSort } = useTableHeadSort();

  return (
    <thead className="bg-slate-50/80 border-b border-slate-100">
      <tr>
        {columns.map((col) => {
          const isSorted = Boolean(col.sortKey && activeSortBy === col.sortKey);
          const sortDirection = isSorted ? activeSortOrder : null;
          const ariaSort =
            sortDirection === 'asc'
              ? 'ascending'
              : sortDirection === 'desc'
                ? 'descending'
                : col.sortKey
                  ? 'none'
                  : undefined;

          return (
            <th
              key={col.key}
              aria-sort={ariaSort}
              className={cn(
                'px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500',
                col.align
              )}
            >
              {col.sortKey ? (
                <button
                  type="button"
                  onClick={() => handleSort(col.sortKey!)}
                  className={cn(
                    'group inline-flex items-center gap-1.5 uppercase tracking-wider transition-colors cursor-pointer select-none',
                    isSorted ? 'text-[#0d9488]' : 'text-slate-500 hover:text-slate-800'
                  )}
                >
                  <span>{col.label}</span>
                  {sortDirection === 'asc' ? (
                    <ArrowUp className="w-3.5 h-3.5 text-[#0d9488]" />
                  ) : sortDirection === 'desc' ? (
                    <ArrowDown className="w-3.5 h-3.5 text-[#0d9488]" />
                  ) : (
                    <ArrowUpDown className="w-3.5 h-3.5 opacity-40 group-hover:opacity-80 transition-opacity" />
                  )}
                </button>
              ) : (
                col.label
              )}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
