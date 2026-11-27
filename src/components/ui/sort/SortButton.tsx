'use client';

import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { SortDirection } from '@/hooks/useTableSort';
import { cn } from '@/lib/utils';

interface SortButtonProps {
  label: string;
  sortKey: string;
  activeSortBy?: string | null;
  sortOrder?: SortDirection;
  onSort?: (sortKey: string) => void;
  className?: string;
}

export function SortButton({
  label,
  sortKey,
  activeSortBy,
  sortOrder,
  onSort,
  className,
}: SortButtonProps) {
  const direction: SortDirection = activeSortBy === sortKey ? (sortOrder ?? null) : null;

  const Icon =
    direction === 'asc'
      ? ArrowUp
      : direction === 'desc'
        ? ArrowDown
        : ArrowUpDown;

  return (
    <button
      type="button"
      onClick={() => onSort?.(sortKey)}
      className={cn(
        'inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer select-none',
        direction ? 'text-[#0d9488]' : 'text-slate-500 hover:text-slate-800',
        className
      )}
    >
      <span>{label}</span>
      <Icon className="w-3.5 h-3.5" />
    </button>
  );
}
