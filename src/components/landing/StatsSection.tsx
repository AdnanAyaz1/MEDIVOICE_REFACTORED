'use client';

import { motion } from 'framer-motion';
import { STATS, EASE } from '@/constants';
import { AnimatedCounter } from './AnimatedCounter';
import { LogoMarquee } from './LogoMarquee';

export function StatsSection() {
  return (
    <section className="pt-8 pb-16 md:pt-12 md:pb-24 relative bg-white">
      <div className="max-w-container-max mx-auto px-4 md:px-10">
        {/* Trusted logos marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="text-xs text-on-surface-variant/50 font-medium uppercase tracking-widest text-center mb-6">
            Trusted by leading healthcare providers
          </p>
          <LogoMarquee />
        </motion.div>

        {/* Stat cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: EASE }}
              className="group relative p-8 pl-10 rounded-2xl bg-white border border-outline-variant/20 overflow-hidden card-glow cursor-pointer"
            >
              {/* Teal left accent bar */}
              <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-secondary via-secondary to-secondary/40" />

              {/* Subtle background glow on hover */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-secondary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/15 transition-colors duration-300">
                  <stat.icon className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold text-on-surface leading-none mb-2">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="text-sm font-bold text-on-surface mb-2">
                    {stat.label}
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
