'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function AnimatedConnector() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <div ref={ref} className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-px">
      {/* Background line */}
      <div className="absolute inset-0 bg-secondary/10" />
      {/* Animated fill */}
      <motion.div
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-secondary/40 via-secondary to-secondary/40"
        initial={{ width: '0%' }}
        animate={isInView ? { width: '100%' } : { width: '0%' }}
        transition={{ duration: 2, delay: 0.3, ease: 'easeInOut' }}
      />
    </div>
  );
}
