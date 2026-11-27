'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TableContainerProps {
  children: ReactNode;
  className?: string;
}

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
