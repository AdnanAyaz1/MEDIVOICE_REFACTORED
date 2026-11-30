'use client';

import { cn } from '@/lib/utils';
import type { PaginationSkeletonProps } from '@/types';
import { MSkeleton } from './MSkeleton';

export function PaginationSkeleton({ className }: PaginationSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex flex-col sm:flex-row sm:items-center gap-3 pt-2 justify-between',
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-3">
        <MSkeleton className="h-4 w-36 rounded" />
        <MSkeleton className="h-8 w-24 rounded-xl" />
      </div>

      <div className="flex items-center justify-end gap-1.5">
        {Array.from({ length: 5 }).map((_, index) => (
          <MSkeleton key={index} className="w-9 h-9 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
