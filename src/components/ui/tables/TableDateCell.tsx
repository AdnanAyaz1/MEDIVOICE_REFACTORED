'use client';

import { formatDate, formatTime } from '@/lib/utils';
import type { TableDateCellProps } from '@/types';

export function TableDateCell({ date, showTime = false }: TableDateCellProps) {
  if (!showTime) {
    return (
      <span className="text-xs font-medium text-slate-700">
        {formatDate(date)}
      </span>
    );
  }

  return (
    <div>
      <p className="text-xs font-medium text-slate-700">{formatDate(date)}</p>
      <p className="text-[10px] text-slate-400 mt-0.5">{formatTime(date)}</p>
    </div>
  );
}
