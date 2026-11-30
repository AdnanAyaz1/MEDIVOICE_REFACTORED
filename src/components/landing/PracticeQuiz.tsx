'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { QUIZ_QUESTIONS, EASE } from '@/constants';
import { usePracticeQuiz } from '@/hooks';

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      delay: i * 0.05,
      ease: EASE,
    },
  }),
};

export function PracticeQuiz() {
  const { step, showResult, handleAnswer, restart, recommended } = usePracticeQuiz();

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-container-max mx-auto px-4 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-secondary/40" />
            <span className="text-xs font-semibold text-secondary uppercase tracking-[0.2em]">Find Your Plan</span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-secondary/40" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-4">What does your practice need?</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">
            Answer 3 quick questions and we&apos;ll recommend the perfect plan for you.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Progress bar */}
          <div className="flex gap-2 mb-8">
            {QUIZ_QUESTIONS.map((_, i) => (
              <div key={i} className="flex-1 h-1.5 rounded-full bg-outline-variant/20 overflow-hidden">
                <motion.div
                  className="h-full bg-secondary rounded-full"
                  initial={false}
                  animate={{ width: showResult ? '100%' : i < step ? '100%' : i === step ? '50%' : '0%' }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              </div>
            ))}
          </div>

          {/* Quiz content */}
          <div className="relative min-h-[340px]">
            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  key={`q-${step}`}
                  initial={{ opacity: 0, y: 14, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -14, filter: 'blur(3px)' }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  <p className="text-sm text-secondary font-semibold mb-2">
                    Question {step + 1} of {QUIZ_QUESTIONS.length}
                  </p>
                  <h3 className="text-2xl font-bold text-on-surface mb-2">{QUIZ_QUESTIONS[step].question}</h3>
                  <p className="text-sm text-on-surface-variant mb-8">{QUIZ_QUESTIONS[step].subtitle}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {QUIZ_QUESTIONS[step].answers.map((answer, i) => (
                      <motion.button
                        key={answer.label}
                        custom={i}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        onClick={() => handleAnswer(answer.label)}
                        className="p-6 rounded-2xl border border-outline-variant/20 bg-white hover:border-secondary/40 hover:bg-secondary/5 hover:shadow-md transition-colors duration-200 text-left group cursor-pointer"
                        whileHover={{ scale: 1.02, y: -2, transition: { duration: 0.15 } }}
                        whileTap={{ scale: 0.98, transition: { duration: 0.1 } }}
                      >
                        <answer.icon className="w-7 h-7 text-secondary mb-3 transition-transform duration-200 group-hover:scale-110" />
                        <span className="text-sm font-semibold text-on-surface group-hover:text-secondary transition-colors">
                          {answer.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.97 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', damping: 14, stiffness: 240, delay: 0.1 }}
                    className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6"
                  >
                    <svg className="w-8 h-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>

                  <h3 className="text-2xl font-bold text-on-surface mb-2">
                    We recommend: <span className="bg-gradient-to-br from-[#0d9488] to-[#14b8a6] bg-clip-text text-transparent">{recommended.plan}</span>
                  </h3>
                  <p className="text-on-surface-variant mb-6 max-w-md mx-auto">{recommended.description}</p>

                  <div className="inline-flex items-baseline gap-2 mb-8">
                    <span className="text-4xl font-extrabold text-on-surface">{recommended.price}</span>
                    {recommended.price !== 'Custom' && <span className="text-on-surface-variant">/month</span>}
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 mb-8">
                    {recommended.features.map((f, idx) => (
                      <motion.span
                        key={f}
                        initial={{ opacity: 0, y: 8, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 0.15 + idx * 0.05, duration: 0.3 }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/8 text-xs font-medium text-secondary"
                      >
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </motion.span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <motion.a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-7 py-3.5 bg-secondary text-white font-semibold rounded-full shadow-lg shadow-secondary/20 transition-colors"
                      whileHover={{ scale: 1.04, y: -2, transition: { duration: 0.15 } }}
                      whileTap={{ scale: 0.96 }}
                    >
                      Get Started
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </motion.a>
                    <motion.button
                      onClick={restart}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="text-sm text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
                    >
                      Retake quiz
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
