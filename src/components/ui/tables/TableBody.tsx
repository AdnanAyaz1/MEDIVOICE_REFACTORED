'use client';

import { TableSkeletonRows } from '@/components/skeletons';
import type { TableBodyProps } from '@/types';
import { TableEmptyState } from './TableEmptyState';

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
