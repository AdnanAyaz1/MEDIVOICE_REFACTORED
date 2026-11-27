'use client';

import { cn } from '@/lib/utils';
import type { MSkeletonProps } from '@/types';

export function MSkeleton({ className, style, count = 1 }: MSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={style}
          className={cn(
            'rounded-xl',
            'bg-gradient-to-r from-slate-100 via-[rgba(13,148,136,0.03)] to-slate-100',
            'bg-[length:200%_100%]',
            'animate-[premium-shimmer_1.8s_ease-in-out_infinite]',
            className
          )}
        />
      ))}
    </>
  );
}
