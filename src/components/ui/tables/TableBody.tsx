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
