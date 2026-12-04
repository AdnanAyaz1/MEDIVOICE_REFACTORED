'use client';

import { cn } from '@/lib/utils';
import type { SidebarProps } from '@/types';

export function Sidebar({
  children,
  className,
  collapsed = false,
  mobileOpen = false,
  onMobileClose,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={onMobileClose}
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-xs lg:hidden"
        />
      )}
      <aside
        className={cn(
          'fixed left-0 top-0 bottom-0 z-50 lg:z-40 flex flex-col',
          'bg-white/95 lg:bg-white/85 backdrop-blur-xl saturate-[1.8]',
          'border-r border-[rgba(13,148,136,0.08)]',
          'shadow-[4px_0_24px_-4px_rgba(15,23,42,0.08)] lg:shadow-[4px_0_24px_-4px_rgba(15,23,42,0.04)]',
          'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          'w-[260px]',
          collapsed ? 'lg:w-[72px]' : 'lg:w-[260px]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          className
        )}
      >
        {children}
      </aside>
    </>
  );
}
