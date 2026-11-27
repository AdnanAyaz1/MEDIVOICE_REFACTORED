'use client';

import { useState, forwardRef, type InputHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const AnimatedInput = forwardRef<HTMLInputElement, AnimatedInputProps>(
  ({ label, error, className, onFocus, onBlur, value, ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const [hasValue, setHasValue] = useState(false);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setFocused(false);
      setHasValue(!!e.target.value);
      onBlur?.(e);
    };

    const isFloating = focused || hasValue || !!value;

    return (
      <div className="relative w-full">
        {label && (
          <motion.label
            initial={false}
            animate={{
              y: isFloating ? -20 : 0,
              scale: isFloating ? 0.85 : 1,
              color: error
                ? '#ef4444'
                : focused
                  ? '#0d9488'
                  : '#94a3b8',
            }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-3 top-1/2 -translate-y-1/2 origin-left pointer-events-none text-sm z-10 font-medium"
          >
            {label}
          </motion.label>
        )}
        <input
          ref={ref}
          onFocus={handleFocus}
          onBlur={handleBlur}
          value={value}
          className={cn(
            'flex h-9 w-full rounded-lg border bg-white px-3 py-2 text-sm transition-colors duration-150 outline-none',
            'placeholder:text-slate-400',
            'focus:border-[#0d9488] focus:ring-2 focus:ring-[#0d9488]/20',
            'hover:border-slate-300',
            error
              ? 'border-red-300 focus:border-red-400 focus:ring-red-300/20'
              : 'border-slate-200',
            label && 'pt-4',
            className
          )}
          {...props}
        />
        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-xs text-red-500 mt-1.5"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

AnimatedInput.displayName = 'AnimatedInput';

export { AnimatedInput };
