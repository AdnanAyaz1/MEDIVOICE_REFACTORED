'use client';

import { TableSkeletonRows } from '@/components/skeletons';
import { cn } from '@/lib/utils';
import { TableEmptyState } from './TableEmptyState';
import type { DataTableProps } from '@/types';

export function DataTable<T extends object>({
  columns,
  data,
  isLoading = false,
  skeletonRows = 5,
  onRowClick,
  emptyMessage = 'No records found.',
  emptyIcon,
  className,
}: DataTableProps<T>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[rgba(13,148,136,0.06)] bg-white/80 backdrop-blur-sm overflow-hidden',
        className
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-full">
          <thead className="bg-slate-50/80 border-b border-slate-100">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    'px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap',
                    col.className
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100/80">
            {isLoading ? (
              <TableSkeletonRows columns={columns.length} rowCount={skeletonRows} />
            ) : data.length === 0 ? (
              <TableEmptyState colSpan={columns.length} message={emptyMessage} icon={emptyIcon} />
            ) : (
              data.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  onClick={onRowClick ? () => onRowClick(row, rowIndex) : undefined}
                  className={cn(
                    'hover:bg-slate-50/70 transition-colors',
                    onRowClick && 'cursor-pointer'
                  )}
                >
                  {columns.map((col) => (
                    <td key={col.key} className={cn('px-4 py-3 text-sm text-slate-700', col.className)}>
                      {col.render
                        ? col.render(row, rowIndex)
                        : String((row as Record<string, unknown>)[col.key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
