'use client';

import { EASE } from '@/constants';
import type { FeatureCardProps } from '@/types';
import { motion } from 'framer-motion';

export function FeatureCard({ icon: Icon, title, description, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className="group relative"
    >
      <div className="relative p-8 pl-10 rounded-2xl bg-white border border-outline-variant/20 overflow-hidden transition-all duration-200 hover:border-secondary/40 hover:shadow-md">
        {/* Teal left accent bar */}
        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-secondary via-secondary to-secondary/40" />

        <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5 group-hover:bg-secondary/15 transition-colors duration-200">
          <Icon className="w-6 h-6 text-secondary" />
        </div>
        <h3 className="text-lg font-bold text-on-surface mb-3">{title}</h3>
        <p className="text-sm text-on-surface-variant leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
