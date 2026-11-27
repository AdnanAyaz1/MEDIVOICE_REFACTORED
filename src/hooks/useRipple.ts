'use client';

import { useCallback, useRef, type MouseEvent } from 'react';
import type { RippleOptions } from '@/types';

export function useRipple(options: RippleOptions = {}) {
  const { color = 'rgba(13, 148, 136, 0.15)', duration = 600 } = options;
  const containerRef = useRef<HTMLDivElement>(null);

  const createRipple = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      const container = containerRef.current;
      if (!container) return;

      const button = e.currentTarget;
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const size = Math.max(rect.width, rect.height) * 2;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
        width: ${size}px;
        height: ${size}px;
        left: ${x - size / 2}px;
        top: ${y - size / 2}px;
        background: ${color};
        transform: scale(0);
        animation: ripple-expand ${duration}ms ease-out forwards;
      `;

      container.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, duration);
    },
    [color, duration]
  );

  return { containerRef, createRipple };
}
