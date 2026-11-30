'use client';

import { CARD_HOVER_CLASS, CARD_PADDING_MAP, CARD_VARIANT_MAP } from '@/constants/ui';
import { cn } from '@/lib/utils';
import type { CardProps } from '@/types';

export function Card({
  children,
  className,
  variant = 'default',
  hover = false,
  padding = 'md',
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-2xl',
        CARD_VARIANT_MAP[variant],
        CARD_PADDING_MAP[padding],
        hover && CARD_HOVER_CLASS,
        className
      )}
    >
      {children}
    </div>
  );
}
