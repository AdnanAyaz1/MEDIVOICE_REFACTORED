'use client';

import { motion } from 'framer-motion';
import { IMPLEMENTATION_STEPS, EASE } from '@/constants';

export function ImplementationSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-container-max mx-auto px-4 md:px-10">
        {/* Top part â€” headline + image */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-4 leading-tight">
              Implementation as Simple as a Phone Call
            </h2>
            <p className="text-on-surface-variant leading-relaxed max-w-lg">
              We&apos;ve streamlined the onboarding process to ensure your practice can go
              live with zero downtime.
            </p>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/images/office-reception.png"
                alt="Modern office setup for MediVoice implementation"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom part â€” 3 steps with numbered circles */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-8 left-[16.67%] right-[16.67%] h-px bg-outline-variant/30" />

          {IMPLEMENTATION_STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: EASE }}
              className="relative text-center"
            >
              {/* Step number circle */}
              <div className="relative w-16 h-16 mx-auto mb-5">
                <div className="absolute inset-0 rounded-full border-2 border-secondary/30" />
                <div className="absolute inset-0 rounded-full bg-white flex items-center justify-center">
                  <span className="text-xl font-bold text-secondary">{step.number}</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-on-surface mb-2">{step.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

