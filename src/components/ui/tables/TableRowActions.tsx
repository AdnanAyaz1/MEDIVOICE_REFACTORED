'use client';

import type { TableRowActionsProps } from '@/types';
import { Eye, Trash2 } from 'lucide-react';

export function TableRowActions({ onView, onDelete }: TableRowActionsProps) {
  return (
    <div className="inline-flex items-center gap-1">
      {onView && (
        <button
          type="button"
          onClick={onView}
          title="View Details"
          aria-label="View details"
          className="p-1.5 rounded-lg text-slate-400 hover:text-[#0d9488] hover:bg-slate-100 transition-colors"
        >
          <Eye className="w-4 h-4" />
        </button>
      )}
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          title="Delete"
          aria-label="Delete"
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
