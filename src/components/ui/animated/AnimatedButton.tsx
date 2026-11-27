'use client';

import { forwardRef } from 'react';
import { useRipple } from '@/hooks';
import type { AnimatedButtonProps } from '@/types';
import { cn } from '@/lib/utils';

const variantStyles = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/90',
  teal: 'bg-[#0d9488] text-white hover:bg-[#0f766e] shadow-sm hover:shadow-md',
  ghost: 'text-foreground hover:bg-muted',
  outline: 'border border-border bg-transparent hover:bg-muted',
  destructive: 'bg-destructive/10 text-destructive hover:bg-destructive/20',
};

const sizeStyles = {
  sm: 'h-7 px-2.5 text-xs rounded-lg gap-1.5',
  default: 'h-8 px-3 text-sm rounded-lg gap-2',
  lg: 'h-10 px-4 text-sm rounded-xl gap-2',
};

const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ children, variant = 'default', size = 'default', className, disabled, onClick, ...props }, ref) => {
    const { containerRef, createRipple } = useRipple({
      color: variant === 'teal' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(13, 148, 136, 0.1)',
    });

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!disabled) {
        createRipple(e);
        onClick?.(e);
      }
    };

    return (
      <div ref={containerRef} className="relative inline-flex overflow-hidden rounded-lg">
        <button
          ref={ref}
          disabled={disabled}
          onClick={handleClick}
          className={cn(
            'relative inline-flex items-center justify-center font-medium whitespace-nowrap transition-all duration-150 outline-none select-none',
            'focus-visible:ring-2 focus-visible:ring-[#0d9488]/50 focus-visible:ring-offset-2',
            'disabled:pointer-events-none disabled:opacity-50',
            'active:scale-[0.98]',
            variantStyles[variant],
            sizeStyles[size],
            className
          )}
          {...props}
        >
          {children}
        </button>
      </div>
    );
  }
);

AnimatedButton.displayName = 'AnimatedButton';

export { AnimatedButton };
