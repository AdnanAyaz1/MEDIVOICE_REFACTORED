'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';

interface MSelectOption {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

interface MSelectProps {
  options: MSelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  triggerClassName?: string;
  align?: 'left' | 'right';
  openUp?: boolean;
}

export function MSelect({
  options,
  value,
  onChange,
  placeholder = 'Select...',
  className,
  triggerClassName,
  align = 'left',
  openUp = false,
}: MSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  const updatePosition = useCallback(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      top: openUp ? rect.top - 8 : rect.bottom + 4,
      left: align === 'right' ? rect.right - 208 : rect.left,
    });
  }, [align, openUp]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (open) {
      updatePosition();
      const onScroll = () => {
        if (open) updatePosition();
      };
      window.addEventListener('scroll', onScroll, true);
      window.addEventListener('resize', onScroll);
      return () => {
        window.removeEventListener('scroll', onScroll, true);
        window.removeEventListener('resize', onScroll);
      };
    }
  }, [open, updatePosition]);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center gap-2 h-9 px-3 rounded-xl text-xs font-medium',
          'bg-white/90 backdrop-blur-sm',
          'border border-[rgba(13,148,136,0.12)]',
          'transition-all duration-200',
          'hover:border-[rgba(13,148,136,0.25)]',
          'focus:outline-none focus:border-[#0d9488] focus:shadow-[0_0_0_3px_rgba(13,148,136,0.1)]',
          selected && selected.value !== 'all'
            ? 'text-[#0d9488] border-[rgba(13,148,136,0.2)]'
            : 'text-slate-600',
          triggerClassName
        )}
      >
        {selected?.icon && <span className="w-3.5 h-3.5 flex-shrink-0">{selected.icon}</span>}
        <span className="truncate">{selected?.label ?? placeholder}</span>
        <svg
          className={cn(
            'w-3.5 h-3.5 text-slate-400 transition-transform duration-200 flex-shrink-0',
            open ? (openUp ? '-rotate-180' : 'rotate-180') : ''
          )}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open &&
        createPortal(
          <div
            className={cn(
              'fixed w-52 py-1.5 rounded-xl',
              'bg-white/95 backdrop-blur-xl',
              'border border-[rgba(13,148,136,0.08)]',
              'shadow-[0_8px_32px_-8px_rgba(15,23,42,0.12),0_2px_8px_-2px_rgba(15,23,42,0.06)]',
              'animate-[scaleIn_0.15s_ease-out]'
            )}
            style={{
              top: openUp ? undefined : pos.top,
              bottom: openUp ? `calc(100vh - ${pos.top}px)` : undefined,
              left: pos.left,
              zIndex: 9999,
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2 mx-1 my-0.5 rounded-lg text-xs',
                  'transition-all duration-150 ease-linear text-left',
                  'hover:bg-gradient-to-r hover:from-[rgba(13,148,136,0.08)] hover:to-[rgba(13,148,136,0.04)]',
                  value === option.value
                    ? 'text-[#0d9488] font-semibold bg-[rgba(13,148,136,0.06)]'
                    : 'text-slate-600 hover:text-[#0d9488]'
                )}
              >
                {option.icon && <span className="w-3.5 h-3.5 flex-shrink-0">{option.icon}</span>}
                {option.label}
                {value === option.value && (
                  <svg
                    className="w-3.5 h-3.5 ml-auto text-[#0d9488]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                )}
              </button>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
}
