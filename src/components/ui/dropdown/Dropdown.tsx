'use client';

import { cn } from '@/lib/utils';
import { type ReactNode, useEffect, useRef } from 'react';

interface DropdownProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  align?: 'left' | 'right';
  direction?: 'down' | 'up';
  className?: string;
}

export function Dropdown({
  open,
  onClose,
  children,
  align = 'right',
  direction = 'down',
  className,
}: DropdownProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(e: MouseEvent) {
      const container = ref.current?.parentElement ?? ref.current;
      if (container && !container.contains(e.target as Node)) {
        onClose();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      onClick={(e) => e.stopPropagation()}
      className={cn(
        'absolute z-50 w-48 py-1.5 rounded-xl',
        'bg-white/95 backdrop-blur-xl',
        'border border-[rgba(13,148,136,0.08)]',
        'shadow-[0_8px_32px_-8px_rgba(15,23,42,0.12),0_2px_8px_-2px_rgba(15,23,42,0.06)]',
        direction === 'up' ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
        align === 'right' ? 'right-0' : 'left-0',
        className
      )}
    >
      {children}
    </div>
  );
}
