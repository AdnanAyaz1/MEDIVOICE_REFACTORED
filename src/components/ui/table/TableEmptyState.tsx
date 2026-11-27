'use client';

import { Inbox } from 'lucide-react';
import type { TableEmptyStateProps } from '@/types';

export function TableEmptyState({
  colSpan,
  message = 'No records found.',
  icon,
}: TableEmptyStateProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-6 py-14 text-center">
        <div className="flex flex-col items-center justify-center gap-2.5 text-slate-400">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center">
            {icon ?? <Inbox className="w-6 h-6 text-slate-300" />}
          </div>
          <p className="text-sm font-medium text-slate-500">{message}</p>
        </div>
      </td>
    </tr>
  );
}
