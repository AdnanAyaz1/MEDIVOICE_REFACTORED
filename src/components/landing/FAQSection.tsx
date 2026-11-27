'use client';

import { motion } from 'framer-motion';
import { FAQS, EASE } from '@/constants';
import { useFAQ } from '@/hooks';
import { FAQItem } from './FAQItem';

export function FAQSection() {
  const { openIndex, toggleFAQ } = useFAQ();

  return (
    <section className="py-16 md:py-24 bg-surface-container-low/50">
      <div className="max-w-container-max mx-auto px-4 md:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Header */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px w-8 bg-gradient-to-r from-transparent to-secondary/40" />
              <span className="text-xs font-semibold text-secondary uppercase tracking-[0.2em]">FAQ</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-on-surface-variant mb-8">
              Everything you need to know about MediVoice. Can&apos;t find what you&apos;re looking for? Contact our team.
            </p>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-secondary/80 transition-colors">
              Contact Support &rarr;
            </a>
          </motion.div>

          {/* Right - FAQ items */}
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
              >
                <FAQItem
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === i}
                  onToggle={() => toggleFAQ(i)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
