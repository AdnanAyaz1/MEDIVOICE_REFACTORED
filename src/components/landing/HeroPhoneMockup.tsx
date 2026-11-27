'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, PhoneOff, Mic, Volume2 } from 'lucide-react';
import { EASE } from '@/constants/landing';

export function HeroPhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
      className="relative flex justify-center lg:justify-end"
    >
      {/* Outer ambient glow behind phone */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-teal-500/20 via-teal-400/10 to-transparent rounded-[48px] blur-2xl pointer-events-none" />

      {/* Phone container with realistic hardware bezel */}
      <motion.div
        className="phone-mockup relative z-10 select-none shadow-[0_25px_80px_-15px_rgba(15,23,42,0.4),0_0_50px_-10px_rgba(13,148,136,0.25)]"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Optical glass specular reflection overlay */}
        <div className="absolute inset-0 phone-glass-glare pointer-events-none z-20" />

        {/* Phone screen content */}
        <div className="absolute inset-0 flex flex-col p-6 z-10">
          {/* Dynamic Island / Hardware Status Bar */}
          <div className="flex items-center justify-between mb-5">
            <span className="text-[11px] text-white/70 font-semibold tracking-tight">9:41</span>
            
            {/* Dynamic Island Pill */}
            <div className="h-5 px-3 bg-black/80 border border-white/10 rounded-full flex items-center gap-2 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[9px] text-emerald-300 font-medium tracking-wider uppercase">Active AI Call</span>
            </div>

            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-2 rounded-[2px] border border-white/50 p-[1px] flex items-center">
                <div className="w-full h-full bg-white rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* AI Voice Caller Header */}
          <div className="flex items-center gap-3 mb-5 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <motion.div
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0d9488] to-[#0f766e] flex items-center justify-center shadow-lg shadow-teal-900/30"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Volume2 className="w-5 h-5 text-white" />
            </motion.div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-white truncate">MediVoice Reception</p>
                <span className="text-[10px] text-emerald-400 font-mono">01:48</span>
              </div>
              <p className="text-[11px] text-teal-300/80">Dr. Chen Family Practice</p>
            </div>
          </div>

          {/* Animated Clinical Audio Waveform */}
          <div className="flex items-end justify-center gap-1 h-16 mb-5 px-4 py-2 rounded-2xl bg-black/40 border border-white/5">
            {[14, 28, 42, 22, 56, 32, 48, 64, 38, 50, 24, 60, 36, 48, 20, 52, 34, 18].map((baseHeight, i) => (
              <motion.div
                key={i}
                className="w-1 bg-gradient-to-t from-teal-500 to-teal-300 rounded-full"
                animate={{
                  height: [`${Math.max(6, baseHeight * 0.25)}px`, `${baseHeight}px`, `${Math.max(6, baseHeight * 0.3)}px`],
                }}
                transition={{
                  duration: 1.1 + (i % 4) * 0.15,
                  repeat: Infinity,
                  delay: i * 0.05,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Real-time Clinical Transcript Bubble Stream */}
          <div className="flex-1 space-y-3 overflow-hidden">
            <motion.div
              className="bg-white/10 rounded-2xl rounded-tl-sm p-3.5 border border-white/10 backdrop-blur-sm"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <p className="text-[10px] font-bold text-teal-400 uppercase tracking-wider mb-1">
                Patient (Eleanor V.)
              </p>
              <p className="text-xs text-slate-100 leading-relaxed">
                &ldquo;Hello, I need to reschedule my cardiology follow-up with Dr. Chen to this Thursday morning.&rdquo;
              </p>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-[#0d9488]/30 to-[#0f766e]/20 rounded-2xl rounded-tr-sm p-3.5 border border-teal-500/30 backdrop-blur-sm shadow-sm"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <div className="flex items-center justify-between mb-1">
                <p className="text-[10px] font-bold text-teal-300 uppercase tracking-wider">
                  MediVoice AI
                </p>
                <span className="text-[9px] text-teal-200/60 font-mono">380ms latency</span>
              </div>
              <p className="text-xs text-white leading-relaxed">
                &ldquo;I found Thursday at 10:15 AM with Dr. Chen. I&apos;ve reserved that slot and texted your confirmation!&rdquo;
              </p>
            </motion.div>
          </div>

          {/* In-Call Phone Action Controls */}
          <div className="flex items-center justify-around pt-3 border-t border-white/10">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-white/20 transition-colors">
              <Mic className="w-4 h-4" />
            </div>
            <motion.div
              className="w-12 h-12 rounded-full bg-rose-500/90 hover:bg-rose-600 flex items-center justify-center text-white shadow-lg shadow-rose-900/40 cursor-pointer"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <PhoneOff className="w-5 h-5" />
            </motion.div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-white/20 transition-colors">
              <Volume2 className="w-4 h-4" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating 3D Depth Badges */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.85 }}
        whileHover={{ scale: 1.05, y: -2 }}
        className="absolute -left-6 top-1/4 glass-card rounded-2xl px-4 py-3 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.12)] border border-teal-500/20 backdrop-blur-xl z-20 hidden md:flex items-center gap-3 bg-white/90"
      >
        <div className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-200/60 flex items-center justify-center text-[#0d9488]">
          <Shield className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900">HIPAA Certified</p>
          <p className="text-[10px] text-slate-500">BAA Signed & Encrypted</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 1.05 }}
        whileHover={{ scale: 1.05, y: -2 }}
        className="absolute -right-6 bottom-1/4 glass-card rounded-2xl px-4 py-3 shadow-[0_12px_30px_-8px_rgba(0,0,0,0.12)] border border-teal-500/20 backdrop-blur-xl z-20 hidden md:flex items-center gap-3 bg-white/90"
      >
        <div className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-200/60 flex items-center justify-center text-[#0d9488]">
          <Zap className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900">&lt; 500ms Latency</p>
          <p className="text-[10px] text-slate-500">Live WebRTC Voice</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
