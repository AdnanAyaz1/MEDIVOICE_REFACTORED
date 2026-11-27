'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { FeatureCardProps } from '@/types';
import { EASE } from '@/constants';

export function FeatureCard({ icon: Icon, title, description, delay = 0 }: FeatureCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);

  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative"
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
    >
      <div className="relative p-8 pl-10 rounded-2xl bg-white border border-outline-variant/20 overflow-hidden cursor-pointer card-glow">
        {/* Glare effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) => `radial-gradient(circle at ${gx} ${gy}, rgba(13, 148, 136, 0.1) 0%, transparent 60%)`
            ),
          }}
        />

        {/* Teal left accent bar */}
        <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-secondary via-secondary to-secondary/40" />

        {/* Glow background on hover */}
        <motion.div
          className="absolute -top-20 -right-20 w-40 h-40 bg-secondary/8 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        />

        <motion.div
          className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5 relative z-10 group-hover:bg-secondary/15 transition-colors duration-300"
          whileHover={{ scale: 1.15, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <Icon className="w-6 h-6 text-secondary" />
        </motion.div>
        <h3 className="text-lg font-bold text-on-surface mb-3 relative z-10">
          {title}
        </h3>
        <p className="text-sm text-on-surface-variant leading-relaxed relative z-10">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
