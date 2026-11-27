'use client';

import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedSidebarProps {
  children: ReactNode;
  className?: string;
  collapsed?: boolean;
}

const sidebarVariants: Variants = {
  expanded: {
    width: 'auto',
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
  collapsed: {
    width: 'auto',
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  },
};

export function AnimatedSidebar({
  children,
  className,
  collapsed = false,
}: AnimatedSidebarProps) {
  return (
    <motion.aside
      variants={sidebarVariants}
      animate={collapsed ? 'collapsed' : 'expanded'}
      className={cn(
        'flex flex-col h-full bg-white border-r border-slate-200',
        className
      )}
    >
      {children}
    </motion.aside>
  );
}

interface AnimatedNavItemProps {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
}

export function AnimatedNavItem({
  children,
  active = false,
  onClick,
  className,
  icon,
}: AnimatedNavItemProps) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: 2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.1 }}
      className={cn(
        'flex items-center gap-3 w-full px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150',
        active
          ? 'bg-[#0d9488]/10 text-[#0d9488]'
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
        className
      )}
    >
      {icon && <span className="w-5 h-5 shrink-0">{icon}</span>}
      <span className="truncate">{children}</span>
    </motion.button>
  );
}

interface AnimatedNavGroupProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function AnimatedNavGroup({
  title,
  children,
  className,
}: AnimatedNavGroupProps) {
  return (
    <div className={cn('space-y-1', className)}>
      <p className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
        {title}
      </p>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

import { type ReactNode } from 'react';
