'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  icon: ReactNode;
  badge?: string;
}

interface SidebarNavProps {
  items: NavItem[];
  collapsed?: boolean;
  className?: string;
}

export function SidebarNav({ items, collapsed = false, className }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav className={cn('flex flex-col gap-1 px-3', className)}>
      {items.map((item) => {
        const isActive = item.href === '/dashboard'
          ? pathname === '/dashboard'
          : pathname === item.href || pathname.startsWith(item.href + '/');
        return (
          <Link
            key={item.href}
            href={item.href}
            title={collapsed ? item.label : undefined}
            className={cn(
              'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
              'transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
              isActive
                ? 'bg-[rgba(13,148,136,0.1)] text-[#0d9488] border border-[rgba(13,148,136,0.2)] shadow-[0_2px_8px_-2px_rgba(13,148,136,0.2)]'
                : 'text-slate-600 hover:bg-[rgba(13,148,136,0.04)] hover:text-slate-900 border border-transparent',
              collapsed && 'justify-center px-0',
              className
            )}
          >
            {/* Active indicator bar */}
            {isActive && (
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[60%] bg-[#0d9488] rounded-r-full" />
            )}

            <span className={cn(
              'flex-shrink-0 w-5 h-5 flex items-center justify-center transition-colors duration-200',
              isActive ? 'text-[#0d9488]' : 'text-slate-400 group-hover:text-slate-600'
            )}>
              {item.icon}
            </span>

            {!collapsed && (
              <>
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-br from-[rgba(13,148,136,0.1)] to-[rgba(13,148,136,0.05)] text-[#0d9488] border border-[rgba(13,148,136,0.15)]">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
