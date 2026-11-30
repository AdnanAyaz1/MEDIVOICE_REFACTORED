'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { EASE } from '@/constants';
import { useTestimonials } from '@/hooks';

export function TestimonialsSection() {
  const {
    active,
    direction,
    currentTestimonial: t,
    next,
    prev,
    goTo,
    testimonials,
  } = useTestimonials();

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-container-max mx-auto px-4 md:px-10">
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
              Testimonials
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-secondary/40" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">
            See how healthcare providers are transforming their practice with MediVoice.
          </p>
        </motion.div>

        {/* Testimonial card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-outline-variant/20 shadow-lg">
            {/* Quote icon */}
            <svg className="w-10 h-10 text-secondary/20 mb-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                initial={{ opacity: 0, x: direction > 0 ? 50 : -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -50 : 50 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-secondary fill-secondary" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-lg md:text-xl text-on-surface leading-relaxed mb-8">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Author + stat */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                  <div>
                    <div className="font-bold text-on-surface">{t.author}</div>
                    <div className="text-sm text-on-surface-variant">
                      {t.role}, {t.practice}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-extrabold bg-gradient-to-br from-[#0d9488] to-[#14b8a6] bg-clip-text text-transparent">{t.stat}</div>
                    <div className="text-xs text-on-surface-variant">{t.statLabel}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-outline-variant/20">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === active ? 'bg-secondary w-6' : 'bg-outline-variant/40 hover:bg-outline-variant w-2'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-secondary/5 hover:border-secondary/20 transition-colors"
                  aria-label="Previous testimonial"
                >
                  <svg className="w-4 h-4 text-on-surface-variant" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-secondary/5 hover:border-secondary/20 transition-colors"
                  aria-label="Next testimonial"
                >
                  <svg className="w-4 h-4 text-on-surface-variant" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

