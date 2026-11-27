'use client';

import { motion } from 'framer-motion';
import { STEPS, EASE } from '@/constants';
import { AnimatedConnector } from './AnimatedConnector';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-[#0f172a] text-white relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-4 md:px-10 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-secondary/40" />
            <span className="text-xs font-semibold text-secondary uppercase tracking-[0.2em]">
              How It Works
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-secondary/40" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Up and Running in Days, Not Months
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Our streamlined onboarding process gets your AI voice agent live with minimal
            effort from your team.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-8 relative">
          <AnimatedConnector />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.18, ease: EASE }}
              className="relative text-center group"
            >
              {/* Step number circle */}
              <div className="relative w-24 h-24 mx-auto mb-6">
                {/* Animated ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-secondary/20"
                  whileInView={{ scale: [0.8, 1.05, 1], opacity: [0, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.18 }}
                />
                <div className="absolute inset-2 rounded-full bg-primary-container border-2 border-secondary/30 flex items-center justify-center group-hover:border-secondary/60 transition-colors">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  >
                    <step.icon className="w-8 h-8 text-secondary" />
                  </motion.div>
                </div>
                <motion.div
                  className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-secondary text-white text-xs font-bold flex items-center justify-center"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', delay: 0.5 + i * 0.18, stiffness: 500 }}
                >
                  {step.number}
                </motion.div>
              </div>

              <motion.h3
                className="text-lg font-bold mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.18 }}
              >
                {step.title}
              </motion.h3>
              <motion.p
                className="text-sm text-white/60 leading-relaxed max-w-xs mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.18 }}
              >
                {step.description}
              </motion.p>
            </motion.div>
          ))}
        </div>

        {/* Implementation note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 card-glow">
            <motion.svg
              className="w-4 h-4 text-secondary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </motion.svg>
            <span className="text-sm text-white/70">
              Implementation as Simple as a Phone Call
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
