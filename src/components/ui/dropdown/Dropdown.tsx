'use client';

import { DROPDOWN_EASE } from '@/constants/ui';
import { useClickOutside } from '@/hooks';
import { cn } from '@/lib/utils';
import type { DropdownProps } from '@/types';
import { AnimatePresence, motion } from 'framer-motion';

export function Dropdown({
  open,
  onClose,
  children,
  align = 'right',
  direction = 'down',
  className,
}: DropdownProps) {
  const ref = useClickOutside<HTMLDivElement>(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: direction === 'up' ? -6 : 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: direction === 'up' ? -6 : 6, scale: 0.96 }}
          transition={{ duration: 0.18, ease: DROPDOWN_EASE }}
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
