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
