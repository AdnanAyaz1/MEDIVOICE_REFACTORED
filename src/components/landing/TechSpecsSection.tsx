'use client';

import { motion } from 'framer-motion';
import { TECH_SPECS_FEATURES, TECH_SPECS_TABLE, EASE } from '@/constants';

export function TechSpecsSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-container-max mx-auto px-4 md:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-4 leading-tight">
              Technical Specifications
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-10 max-w-lg">
              Engineered for the most demanding clinical environments, our infrastructure
              provides the reliability and speed required for life-critical communications.
            </p>

            {/* Feature items */}
            <div className="space-y-6">
              {TECH_SPECS_FEATURES.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-on-surface mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right â€” spec table card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
          >
            <div className="bg-[#0f172a] rounded-3xl p-8 overflow-hidden">
              <div className="space-y-0">
                {TECH_SPECS_TABLE.map((spec, i) => (
                  <div
                    key={spec.label}
                    className={`flex items-center justify-between py-5 ${
                      i < TECH_SPECS_TABLE.length - 1 ? 'border-b border-white/10' : ''
                    }`}
                  >
                    <span className="text-sm text-white/60">{spec.label}</span>
                    <span className="text-sm font-semibold text-secondary">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

