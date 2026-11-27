'use client';

import { useEffect, useState } from 'react';
import type { AnimatedCountProps } from '@/types';

function formatNumber(n: number): string {
  return n.toLocaleString('en-US');
}

export function AnimatedCount({ target, isInView }: AnimatedCountProps) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);

      setDisplay(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return <>{formatNumber(display)}</>;
}
