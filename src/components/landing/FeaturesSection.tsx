'use client';

import { motion } from 'framer-motion';
import { INTERACTIVE_FEATURES, EASE } from '@/constants';
import { InteractiveFeatureCard } from '@/components/ui/interactive-feature-card';

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 md:py-24 bg-white">
      <div className="max-w-container-max mx-auto px-4 md:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-4 tracking-tight">
            Precision-Engineered for Modern Practice
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto text-base">
            Our AI agents aren&apos;t just chatbots. They are sophisticated clinical assistants
            capable of handling complex medical workflows.
          </p>
          <p className="text-xs text-on-surface-variant/50 mt-3">Click any feature to learn more</p>
        </motion.div>

        {/* Hero feature card â€” dark card with neural network image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative rounded-3xl overflow-hidden mb-8 min-h-[320px] md:min-h-[380px]"
        >
          <img
            src="/images/neural-network.png"
            alt="Neural network visualization"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/90 via-[#0f172a]/60 to-transparent" />
          <div className="relative z-10 p-8 md:p-10 max-w-lg flex flex-col justify-center h-full">
            <span className="inline-block text-xs font-semibold text-secondary uppercase tracking-widest mb-3">
              Next-Generation Voice Intelligence
            </span>
            <h3 className="text-lg md:text-xl font-bold text-white leading-snug">
              Powered by advanced neural networks to understand complex medical
              terminology and patient sentiment in real-time.
            </h3>
          </div>
        </motion.div>

        {/* Interactive feature cards â€” click to expand */}
        <div className="grid md:grid-cols-3 gap-6">
          {INTERACTIVE_FEATURES.map((feature, i) => (
            <InteractiveFeatureCard
              key={feature.title}
              feature={feature}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

