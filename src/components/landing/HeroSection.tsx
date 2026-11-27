'use client';

import { MagneticButton } from '@/components/ui/magnetic-button';
import { EASE } from '@/constants/landing';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { HeroPhoneMockup } from './HeroPhoneMockup';
import { HeroSocialProof } from './HeroSocialProof';

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-slate-50/50">
      {/* Ambient Radial Lighting & Subtle Grid Background */}
      <div className="absolute inset-0 hero-ambient-glow pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d948808_1px,transparent_1px),linear-gradient(to_bottom,#0d948808_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-container-max mx-auto px-4 md:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Hero Narrative */}
          <div className="relative z-10 max-w-2xl">
            {/* Live Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 shadow-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0d9488]" />
              </span>
              <span className="text-xs font-semibold text-teal-800 tracking-wide uppercase">
                Clinical-Grade AI Voice Platform
              </span>
              <span className="w-1 h-1 rounded-full bg-teal-300" />
              <span className="text-[11px] font-medium text-teal-600">HIPAA Compliant</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] sm:leading-[1.08] tracking-tight mb-6 break-words"
            >
              Never miss a patient call.{' '}
              <span className="bg-gradient-to-r from-[#0d9488] via-[#0f766e] to-teal-700 bg-clip-text text-transparent">
                Autonomous voice receptionist
              </span>{' '}
              for your clinic.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8"
            >
              MediVoice answers 24/7 with zero hold times, schedules appointments directly into your
              EHR, triages inquiries, and routes urgent clinical matters to your staff in real-time.
            </motion.p>

            {/* Primary & Secondary Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE }}
              className="flex flex-wrap items-center gap-4 mb-8"
            >
              <MagneticButton
                href="/signup"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-[#0d9488] to-[#0f766e] text-white font-semibold rounded-2xl shadow-[0_4px_20px_-4px_rgba(13,148,136,0.5)] hover:shadow-[0_8px_25px_-4px_rgba(13,148,136,0.6)] transition-all"
              >
                <span>Start 14-Day Free Trial</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href="#demo"
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-white text-slate-700 font-semibold rounded-2xl border border-slate-200/80 hover:border-teal-500/40 hover:bg-slate-50 shadow-sm transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center text-[#0d9488] group-hover:scale-110 transition-transform">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Listen to Voice Sample</span>
              </MagneticButton>
            </motion.div>

            {/* Social Proof */}
            <HeroSocialProof />
          </div>

          {/* Right Interactive Phone Hardware Mockup */}
          <HeroPhoneMockup />
        </div>
      </div>
    </section>
  );
}
