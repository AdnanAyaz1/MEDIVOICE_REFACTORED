'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { EASE } from '@/constants/landing';

export function HeroSocialProof() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
      className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200/60"
    >
      {/* Clinician Avatar Stack */}
      <div className="flex -space-x-2">
        {[
          { label: 'Dr. C', bg: 'bg-teal-600', ring: 'ring-white' },
          { label: 'Dr. M', bg: 'bg-emerald-600', ring: 'ring-white' },
          { label: 'RN S', bg: 'bg-cyan-600', ring: 'ring-white' },
          { label: 'Dr. K', bg: 'bg-slate-700', ring: 'ring-white' },
        ].map((avatar, idx) => (
          <div
            key={idx}
            className={`w-8 h-8 rounded-full ${avatar.bg} ring-2 ${avatar.ring} flex items-center justify-center text-[11px] font-bold text-white shadow-sm`}
          >
            {avatar.label}
          </div>
        ))}
      </div>

      {/* Trust Text & Star Rating */}
      <div>
        <div className="flex items-center gap-1 text-amber-500">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          ))}
          <span className="text-xs font-bold text-slate-800 ml-1">4.9/5</span>
        </div>
        <p className="text-xs text-slate-500 mt-0.5">
          Trusted by <span className="font-semibold text-slate-700">250+ clinics</span> & healthcare practices
        </p>
      </div>
    </motion.div>
  );
}
