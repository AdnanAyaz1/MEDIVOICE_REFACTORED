'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterProps {
  label: string;
  options: FilterOption[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  align?: 'left' | 'right';
}

export function Filter({
  label,
  options,
  value,
  onChange,
  className,
  align = 'left',
}: FilterProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  const updatePosition = useCallback(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dropdownWidth = 192; // 12rem = 192px
    let left = align === 'right' ? rect.right - dropdownWidth : rect.left;

    // Viewport bounds protection
    if (typeof window !== 'undefined') {
      if (left + dropdownWidth > window.innerWidth - 12) {
        left = window.innerWidth - dropdownWidth - 12;
      }
      if (left < 12) {
        left = 12;
      }
    }

    setPos({
      top: rect.bottom + 6,
      left,
    });
  }, [align]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        const target = e.target as HTMLElement;
        if (!target.closest('[data-filter-portal]')) {
          setOpen(false);
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (open) {
      updatePosition();
      const onScrollOrResize = () => {
        if (open) updatePosition();
      };
      window.addEventListener('scroll', onScrollOrResize, true);
      window.addEventListener('resize', onScrollOrResize);
      return () => {
        window.removeEventListener('scroll', onScrollOrResize, true);
        window.removeEventListener('resize', onScrollOrResize);
      };
    }
  }, [open, updatePosition]);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className={cn('relative inline-flex', className)}>
      <button
        onClick={() => setOpen(!open)}
        type="button"
        className={cn(
          'flex items-center gap-2 h-9 px-3 rounded-xl text-sm font-medium',
          'bg-white/90 backdrop-blur-sm',
          'border border-[rgba(13,148,136,0.12)]',
          'transition-all duration-200',
          'hover:border-[rgba(13,148,136,0.25)]',
          'focus:outline-none focus:border-[#0d9488] focus:shadow-[0_0_0_3px_rgba(13,148,136,0.1)]',
          selected && selected.value !== 'all'
            ? 'text-[#0d9488] border-[rgba(13,148,136,0.25)] bg-[rgba(13,148,136,0.04)]'
            : 'text-slate-600'
        )}
      >
        <svg
          className="w-3.5 h-3.5 text-[#0d9488]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
          />
        </svg>
        <span>{label}</span>
        {selected && selected.value !== 'all' && (
          <span className="text-xs text-[#0d9488] font-semibold">· {selected.label}</span>
        )}
        <svg
          className={cn(
            'w-3.5 h-3.5 text-slate-400 transition-transform duration-200',
            open && 'rotate-180 text-[#0d9488]'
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
            data-filter-portal
            className={cn(
              'fixed w-48 py-1.5 rounded-xl',
              'bg-white/95 backdrop-blur-xl',
              'border border-[rgba(13,148,136,0.12)]',
              'shadow-[0_8px_32px_-8px_rgba(15,23,42,0.16),0_2px_8px_-2px_rgba(15,23,42,0.08)]',
              'animate-[scaleIn_0.15s_ease-out]'
            )}
            style={{ top: pos.top, left: pos.left, zIndex: 9999 }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  onChange?.(option.value);
                  setOpen(false);
                }}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-2 mx-1 my-0.5 rounded-lg text-sm text-left',
                  'transition-all duration-150 ease-linear',
                  'hover:bg-gradient-to-r hover:from-[rgba(13,148,136,0.08)] hover:to-[rgba(13,148,136,0.04)] hover:text-[#0d9488]',
                  value === option.value
                    ? 'text-[#0d9488] font-semibold bg-[rgba(13,148,136,0.06)]'
                    : 'text-slate-600'
                )}
              >
                <span>{option.label}</span>
                {value === option.value && (
                  <svg
                    className="w-3.5 h-3.5 text-[#0d9488] mr-2"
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
