'use client';

import React, { forwardRef, useId, useState } from 'react';
import { Eye, EyeOff, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  required?: boolean;
  hint?: string;
  icon?: LucideIcon | React.ReactNode;
  rightElement?: React.ReactNode;
  containerClassName?: string;
  labelClassName?: string;
}

function renderIcon(icon: LucideIcon | React.ReactNode) {
  if (!icon) return null;
  if (React.isValidElement(icon)) return icon;
  if (typeof icon === 'function' || (typeof icon === 'object' && 'render' in icon)) {
    const IconComponent = icon as LucideIcon;
    return <IconComponent className="h-4 w-4" />;
  }
  return icon;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      required,
      hint,
      icon,
      rightElement,
      containerClassName,
      labelClassName,
      className,
      type = 'text',
      id,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const generatedId = useId();
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
    const inputId =
      id ||
      props.name ||
      (label ? label.toLowerCase().replace(/\s+/g, '-') : generatedId);

    const hasIcon = Boolean(icon);
    const hasRight = isPassword || Boolean(rightElement);

    return (
      <div className={cn('space-y-1.5', containerClassName)}>
        {(label || hint) && (
          <div className="flex items-center justify-between">
            {label && (
              <label
                htmlFor={inputId}
                className={cn('block text-xs font-semibold text-slate-700', labelClassName)}
              >
                {label} {required && <span className="text-rose-500">*</span>}
              </label>
            )}
            {hint && <span className="text-[11px] text-slate-400">{hint}</span>}
          </div>
        )}

        <div className="relative">
          {hasIcon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              {renderIcon(icon)}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={inputType}
            className={cn(
              'w-full rounded-xl border bg-slate-50/70 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200',
              hasIcon ? 'pl-10' : 'px-3.5',
              hasRight && 'pr-10',
              error
                ? 'border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10'
                : 'border-slate-200 focus:border-[#0d9488] focus:bg-white focus:ring-2 focus:ring-[rgba(13,148,136,0.1)]',
              className
            )}
            {...props}
          />

          {isPassword ? (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              tabIndex={-1}
              className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 focus:outline-none"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          ) : (
            rightElement && (
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                {rightElement}
              </div>
            )
          )}
        </div>

        {error && (
          <p className="text-[11px] font-medium text-rose-500">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
