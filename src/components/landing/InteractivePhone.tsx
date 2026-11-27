'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { SCENARIOS, EASE } from '@/constants';
import { useInteractivePhone } from '@/hooks';

export function InteractivePhone() {
  const { activeScenario, showAi, handleScenario } = useInteractivePhone();

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-secondary/3 to-white" />

      <div className="max-w-container-max mx-auto px-4 md:px-10 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
            className="flex justify-center"
          >
            <div className="relative w-[320px] max-w-full h-[640px]">
              <motion.div
                className="phone-mockup w-full h-[640px] relative z-10"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="absolute inset-0 flex flex-col p-6">
                  {/* Status bar */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[10px] text-white/50 font-medium">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-3 h-2 rounded-sm bg-white/30" />
                      <div className="w-3 h-2 rounded-sm bg-white/30" />
                      <div className="w-4 h-2 rounded-sm bg-white/50" />
                    </div>
                  </div>

                  {/* AI Agent header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">AI Voice Agent</p>
                      <p className="text-[11px] text-secondary">Active call &bull; 1:42</p>
                    </div>
                  </div>

                  {/* Waveform */}
                  <div className="flex items-end justify-center gap-1 h-12 mb-4">
                    {[...Array(16)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-secondary rounded-full"
                        animate={{ height: ['6px', '24px', '6px'] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.05, ease: 'easeInOut' }}
                      />
                    ))}
                  </div>

                  {/* Transcript */}
                  <div className="flex-1 space-y-3 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`patient-${activeScenario.title}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-white/5 rounded-2xl rounded-tl-sm p-3"
                      >
                        <p className="text-[11px] text-secondary font-medium mb-1">Patient</p>
                        <p className="text-xs text-white/80">{activeScenario.userSpeech}</p>
                      </motion.div>
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                      {showAi && (
                        <motion.div
                          key={`ai-${activeScenario.title}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="bg-secondary/20 rounded-2xl rounded-tr-sm p-3"
                        >
                          <p className="text-[11px] text-secondary font-medium mb-1">AI Agent</p>
                          <p className="text-xs text-white/80">{activeScenario.aiResponse}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Bottom bar */}
                  <div className="flex items-center justify-center gap-4 pt-4">
                    <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                        <svg className="w-4 h-4 text-white rotate-[135deg]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Scenario indicator */}
              <motion.div
                className="absolute -right-4 top-1/4 glass-card rounded-xl px-4 py-3 shadow-lg"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-2">
                  <activeScenario.icon className="w-5 h-5 text-secondary" />
                  <span className="text-xs font-semibold text-on-surface">{activeScenario.title}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Scenario selector */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface mb-4 leading-tight">
              See it in action. <span className="gradient-text">Pick a scenario.</span>
            </h2>
            <p className="text-on-surface-variant mb-8 max-w-md">
              Click any scenario to watch how MediVoice handles real patient conversations &mdash; scheduling, refills, results, and more.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {SCENARIOS.map((scenario, index) => (
                <motion.button
                  key={scenario.title}
                  onClick={() => handleScenario(index)}
                  className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                    activeScenario.title === scenario.title
                      ? 'border-secondary/40 bg-secondary/8 shadow-md shadow-secondary/10'
                      : 'border-outline-variant/20 bg-white hover:border-secondary/20 hover:bg-secondary/3'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <scenario.icon className="w-5 h-5 text-secondary" />
                  <span className={`text-sm font-semibold ${activeScenario.title === scenario.title ? 'text-secondary' : 'text-on-surface'}`}>
                    {scenario.title}
                  </span>
                </motion.button>
              ))}
            </div>

            <motion.p
              className="text-xs text-on-surface-variant/60 mt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              This is a simulated demo. The actual AI voice agent sounds natural and conversational.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
