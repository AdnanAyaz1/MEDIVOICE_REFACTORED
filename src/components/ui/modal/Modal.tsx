'use client';

import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

export function Modal({
  open,
  onClose,
  children,
  title,
  description,
  size = 'md',
  className,
}: ModalProps) {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[rgba(15,23,42,0.3)] backdrop-blur-md animate-[fadeIn_0.2s_ease-out]"
        onMouseDown={(e) => {
          onClose();
        }}
      />

      {/* Dialog */}
      <div
        onMouseDown={(e) => e.stopPropagation()}
        className={cn(
          'relative w-full',
          sizeMap[size],
          'bg-white/95 backdrop-blur-xl',
          'border border-[rgba(13,148,136,0.08)]',
          'rounded-2xl',
          'shadow-[0_24px_64px_-16px_rgba(15,23,42,0.2),0_8px_24px_-8px_rgba(15,23,42,0.1),0_0_0_1px_rgba(13,148,136,0.05)]',
          'animate-[scaleIn_0.2s_cubic-bezier(0.22,1,0.36,1)]',
          className
        )}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors z-10"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        {(title || description) && (
          <div className="px-6 pt-6 pb-0">
            {title && <h2 className="text-lg font-bold text-slate-900">{title}</h2>}
            {description && <p className="text-sm text-slate-500 mt-1">{description}</p>}
          </div>
        )}

        {/* Content */}
        <div className="p-6">{children}</div>
      </div>
    </div>,
    document.body
  );
}
