'use client';

import { type ReactNode, type ButtonHTMLAttributes, useRef } from 'react';
import { cn } from '@/lib/utils';

interface MButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  ripple?: boolean;
}

const variantMap = {
  primary: [
    'bg-gradient-to-r from-[#0d9488] to-[#0f766e] text-white',
    'shadow-[0_2px_8px_-2px_rgba(13,148,136,0.4),0_1px_2px_rgba(13,148,136,0.2)]',
    'hover:from-[#0f766e] hover:to-[#115e59]',
    'hover:shadow-[0_4px_16px_-4px_rgba(13,148,136,0.5),0_2px_4px_rgba(13,148,136,0.3)]',
    'hover:-translate-y-0.5 active:translate-y-0',
  ].join(' '),
  secondary: [
    'bg-slate-100 text-slate-700 border border-slate-200',
    'hover:bg-slate-200/80 hover:border-slate-300',
  ].join(' '),
  ghost: [
    'bg-transparent text-slate-600',
    'hover:bg-slate-100 hover:text-slate-900',
  ].join(' '),
  danger: [
    'bg-rose-500 text-white',
    'shadow-[0_2px_8px_-2px_rgba(244,63,94,0.4)]',
    'hover:bg-rose-600 hover:shadow-[0_4px_16px_-4px_rgba(244,63,94,0.5)]',
  ].join(' '),
  outline: [
    'bg-transparent text-slate-700 border border-slate-200',
    'hover:bg-slate-50 hover:border-slate-300',
  ].join(' '),
};

const sizeMap = {
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-9 px-4 text-sm rounded-xl gap-2',
  lg: 'h-11 px-6 text-sm rounded-xl gap-2',
  icon: 'h-9 w-9 rounded-xl',
};

export function MButton({
  children,
  variant = 'primary',
  size = 'md',
  ripple = true,
  className,
  disabled,
  ...props
}: MButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ripple || disabled) return;
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rippleEl = document.createElement('span');
    rippleEl.className = 'absolute rounded-full bg-white/20 pointer-events-none';
    rippleEl.style.cssText = `left:${x}px;top:${y}px;width:0;height:0;transform:translate(-50%,-50%);animation:ripple-expand 0.5s ease-out forwards`;
    btn.appendChild(rippleEl);
    setTimeout(() => rippleEl.remove(), 500);
    props.onClick?.(e);
  };

  return (
    <button
      ref={btnRef}
      className={cn(
        'relative inline-flex items-center justify-center font-semibold transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d9488]',
        'disabled:opacity-50 disabled:pointer-events-none',
        variantMap[variant],
        sizeMap[size],
        className
      )}
      disabled={disabled}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}
