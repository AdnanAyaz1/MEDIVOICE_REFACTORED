'use client';

import { TABLE_CELL_ALIGN_CLASSES } from '@/constants/table';
import { cn } from '@/lib/utils';
import type { TableCellProps } from '@/types';

export function TableCell({ children, align = 'left', className }: TableCellProps) {
  return (
    <td className={cn('px-4 py-3 text-sm text-slate-700', TABLE_CELL_ALIGN_CLASSES[align], className)}>
      {children}
    </td>
  );
}
