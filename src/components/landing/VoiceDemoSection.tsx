'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Volume2, Sparkles, User, Activity } from 'lucide-react';
import { EASE } from '@/constants/landing';
import { TypingMessage } from './TypingMessage';
import { useVoiceDemo } from '@/hooks/useVoiceDemo';

export function VoiceDemoSection() {
  const { pairIndex, phase, current, handleUserDone, handleAiDone } = useVoiceDemo();

  return (
    <section id="demo" className="py-20 md:py-32 relative bg-white overflow-hidden">
      <div className="max-w-container-max mx-auto px-4 md:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Narrative & Chat Stream */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200/60 text-[11px] font-bold text-teal-800 uppercase tracking-widest mb-4">
              Real-time Voice Engine
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
              Clinical Voice AI That{' '}
              <span className="bg-gradient-to-r from-[#0d9488] to-[#0f766e] bg-clip-text text-transparent">
                Sounds Naturally Human.
              </span>
            </h2>

            <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-8 max-w-lg">
              Trained on tens of thousands of empathetic medical encounters, MediVoice handles conversational interruptions, pauses, and patient anxiety with genuine clinical warmth.
            </p>

            {/* Live Conversation Stream Box */}
            <div className="space-y-4 min-h-[220px] p-6 rounded-3xl bg-slate-50 border border-slate-200/80 shadow-inner">
              {/* User Caller Message */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`user-${pairIndex}`}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex items-start gap-3 max-w-md"
                >
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Patient</p>
                    <div className="text-xs font-medium text-slate-800 leading-relaxed">
                      {phase === 'user' || phase === 'ai' || phase === 'idle' ? (
                        <TypingMessage key={`u-${pairIndex}`} text={current.user} onComplete={handleUserDone} />
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* AI Agent Voice Response */}
              <AnimatePresence mode="wait">
                {phase === 'ai' || phase === 'idle' ? (
                  <motion.div
                    key={`ai-${pairIndex}`}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="flex items-start gap-3 max-w-md ml-auto flex-row-reverse"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0d9488] to-[#0f766e] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md shadow-teal-900/20">
                      <Volume2 className="w-4 h-4" />
                    </div>
                    <div className="bg-slate-900 text-white rounded-2xl rounded-tr-sm px-4 py-3 shadow-lg">
                      <div className="flex items-center justify-between gap-4 mb-0.5">
                        <p className="text-xs font-bold text-teal-400 uppercase tracking-wider">MediVoice AI</p>
                        <span className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
                          <Activity className="w-2.5 h-2.5 animate-pulse" /> Speaking
                        </span>
                      </div>
                      <div className="text-xs text-slate-100 leading-relaxed">
                        <TypingMessage key={`a-${pairIndex}`} text={current.ai} onComplete={handleAiDone} />
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right Voice Core Hardware Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
            className="flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-md bg-gradient-to-br from-[#0f172a] via-[#0f172a] to-[#1e293b] rounded-3xl p-8 sm:p-10 flex flex-col items-center justify-center min-h-[440px] relative overflow-hidden border border-slate-800 shadow-[0_25px_70px_-15px_rgba(15,23,42,0.6)]">
              {/* Concentric Audio Radar Rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-72 h-72 rounded-full border border-teal-500/10 radar-pulse-ring" />
                <div className="w-96 h-96 rounded-full border border-teal-500/5 radar-pulse-ring" style={{ animationDelay: '1s' }} />
              </div>

              {/* Central Glowing Orb */}
              <div className="relative mb-8">
                <motion.div
                  className="w-24 h-24 rounded-full bg-gradient-to-tr from-[#0d9488] to-teal-400 flex items-center justify-center text-white shadow-[0_0_50px_rgba(13,148,136,0.6)]"
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Mic className="w-10 h-10" />
                </motion.div>
              </div>

              {/* Dynamic Sound Frequency Visualizer */}
              <div className="relative flex items-end justify-center gap-1.5 h-16 mb-6">
                {[20, 45, 60, 30, 80, 50, 90, 65, 40, 75, 35, 55, 25].map((h, i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 bg-gradient-to-t from-teal-500 to-teal-300 rounded-full"
                    animate={{ height: [`${h * 0.25}px`, `${h}px`, `${h * 0.25}px`] }}
                    transition={{
                      duration: 1 + (i % 3) * 0.2,
                      repeat: Infinity,
                      delay: i * 0.08,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>

              {/* Clinical Spec Metrics Footer */}
              <div className="w-full pt-6 border-t border-slate-800/80 grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Trained Latency</p>
                  <p className="text-lg font-bold text-white font-mono mt-0.5">&lt; 400ms</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Voice Naturalness</p>
                  <p className="text-lg font-bold text-teal-400 font-mono mt-0.5">4.88 MOS</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
