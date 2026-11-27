'use client';

import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { MagneticButton } from '@/components/ui/magnetic-button';
import { EASE } from '@/constants/landing';

export function CTASection() {
  return (
    <section id="contact" className="py-20 md:py-32 text-white relative bg-slate-900 overflow-hidden">
      {/* Ambient Radial Backdrop Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#0d9488]/20 via-[#0f766e]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-container-max mx-auto px-4 md:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/90 backdrop-blur-2xl p-8 sm:p-14 lg:p-20 text-center shadow-[0_25px_80px_-15px_rgba(0,0,0,0.6)]"
        >
          {/* Animated Medical Beacon Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="relative w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center mx-auto mb-8 shadow-inner"
          >
            <div className="absolute inset-0 rounded-2xl border border-teal-400/40 radar-pulse-ring pointer-events-none" />
            <PhoneCall className="w-7 h-7 text-teal-400" />
          </motion.div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight max-w-3xl mx-auto">
            Ready to upgrade your practice to{' '}
            <span className="bg-gradient-to-r from-teal-400 via-teal-300 to-emerald-300 bg-clip-text text-transparent">
              24/7 autonomous reception?
            </span>
          </h2>

          <p className="max-w-2xl mx-auto mb-10 text-base sm:text-lg text-slate-400 leading-relaxed">
            Deploy your personalized medical AI receptionist in less than 15 minutes. Connect your EHR, customize your clinic greeting, and experience zero missed patient calls.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <MagneticButton
              href="/signup"
              className="group inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#0d9488] to-[#0f766e] text-white font-semibold rounded-2xl shadow-[0_4px_25px_-4px_rgba(13,148,136,0.6)] hover:shadow-[0_8px_30px_-4px_rgba(13,148,136,0.8)] transition-all"
            >
              <span className="text-sm font-bold tracking-wide">Start 14-Day Free Trial</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>

            <MagneticButton
              href="/login"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 text-slate-200 font-semibold rounded-2xl border border-slate-700/80 hover:bg-white/10 hover:border-slate-600 transition-all text-sm"
            >
              <span>Sign In to Existing Portal</span>
            </MagneticButton>
          </div>

          {/* Trust Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>HIPAA Compliant & BAA Signed</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-400" />
              <span>15-Minute Easy Onboarding</span>
            </div>
            <span className="hidden sm:inline text-slate-700">•</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-400" />
              <span>No Credit Card Required</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
