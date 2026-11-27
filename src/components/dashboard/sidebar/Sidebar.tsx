'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  children: ReactNode;
  className?: string;
  collapsed?: boolean;
}

export function Sidebar({ children, className, collapsed = false }: SidebarProps) {
  return (
    <aside
      className={cn(
        'fixed left-0 top-0 bottom-0 z-40 flex flex-col',
        'bg-white/85 backdrop-blur-xl saturate-[1.8]',
        'border-r border-[rgba(13,148,136,0.08)]',
        'shadow-[4px_0_24px_-4px_rgba(15,23,42,0.04)]',
        'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        collapsed ? 'w-[72px]' : 'w-[260px]',
        className
      )}
    >
      {children}
    </aside>
  );
}
