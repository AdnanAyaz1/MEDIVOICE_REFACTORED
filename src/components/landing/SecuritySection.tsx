'use client';

import { motion } from 'framer-motion';
import { CERTIFICATIONS, SECURITY_FEATURES, EASE } from '@/constants';

export function SecuritySection() {
  return (
    <section id="security" className="py-16 md:py-24 bg-[#0f172a] text-white relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent pointer-events-none" />

      <div className="max-w-container-max mx-auto px-4 md:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-secondary/40" />
              <span className="text-xs font-semibold text-secondary uppercase tracking-[0.2em]">
                Security
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
              Medical-Grade Security
            </h2>

            <p className="text-white/60 leading-relaxed mb-8">
              Built from the ground up for healthcare. Your patients&apos; data is protected
              by enterprise-grade security measures that exceed industry standards.
            </p>

            {/* Security features */}
            <div className="space-y-3 mb-8">
              {SECURITY_FEATURES.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-white/80">{feature}</span>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="grid grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert, i) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="relative p-5 pl-7 rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/8"
                >
                  {/* Teal left accent bar */}
                  <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-secondary via-secondary to-secondary/40" />
                  <div className="text-lg font-bold mb-1">{cert.name}</div>
                  <p className="text-xs text-white/50">{cert.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/security-compliance.jpg"
                alt="MediVoice secure healthcare infrastructure - encrypted hospital data center and HIPAA security"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-container/50 to-transparent" />
            </div>

            {/* Floating security badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-4 left-4 md:left-8 bg-slate-900/85 backdrop-blur-lg border border-white/[0.08] rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 shadow-xl max-w-[calc(100%-2rem)]"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-sm font-semibold">99.9% Uptime</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

