'use client';

import { MODAL_EASE, MODAL_SIZE_MAP } from '@/constants/ui';
import { useModal } from '@/hooks';
import { cn } from '@/lib/utils';
import type { ModalProps } from '@/types';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';

export function Modal({
  open,
  onClose,
  children,
  title,
  description,
  size = 'md',
  className,
}: ModalProps) {
  const mounted = useModal(open, onClose);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: MODAL_EASE }}
            className="absolute inset-0 bg-[rgba(15,23,42,0.3)] backdrop-blur-md"
            onMouseDown={onClose}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: MODAL_EASE }}
            onMouseDown={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className={cn(
              'relative w-full',
              MODAL_SIZE_MAP[size],
              'bg-white/95 backdrop-blur-xl',
              'border border-[rgba(13,148,136,0.08)]',
              'rounded-2xl',
              'shadow-[0_24px_64px_-16px_rgba(15,23,42,0.2),0_8px_24px_-8px_rgba(15,23,42,0.1),0_0_0_1px_rgba(13,148,136,0.05)]',
              className
            )}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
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
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
