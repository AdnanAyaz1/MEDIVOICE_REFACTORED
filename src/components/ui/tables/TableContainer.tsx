'use client';

import { cn } from '@/lib/utils';
import type { TableContainerProps } from '@/types';

export function TableContainer({ children, className }: TableContainerProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[rgba(13,148,136,0.06)] bg-white/80 backdrop-blur-sm overflow-hidden',
        className
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-full">{children}</table>
      </div>
    </div>
  );
}
