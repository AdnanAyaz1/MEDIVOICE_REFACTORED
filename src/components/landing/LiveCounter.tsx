'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { TARGET_COUNT } from '@/constants';
import { AnimatedCount } from './AnimatedCount';

export function LiveCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="py-12 md:py-16 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 via-secondary/10 to-secondary/5" />

      <div className="max-w-container-max mx-auto px-4 md:px-10 relative">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider">Live System</span>
          </div>

          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl md:text-7xl font-extrabold bg-gradient-to-br from-[#0d9488] to-[#14b8a6] bg-clip-text text-transparent font-mono">
              <AnimatedCount target={TARGET_COUNT} isInView={isInView} />
            </span>
          </div>

          <p className="text-lg text-on-surface-variant font-medium">
            Patient calls handled by MediVoice AI
          </p>
          <p className="text-sm text-on-surface-variant/60 mt-2">
            and counting... across 500+ healthcare practices nationwide
          </p>

          {/* Animated dots */}
          <div className="flex justify-center gap-1.5 mt-6">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-secondary/30 animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
