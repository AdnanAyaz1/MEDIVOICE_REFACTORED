'use client';

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import Link from 'next/link';
import type { AuthCardProps } from '@/types';

export function AuthCard({ title, subtitle, badge = 'Clinic Portal', children, footer }: AuthCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[440px]"
    >
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-slate-200/60">
        {/* Ambient Top Glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-gradient-to-b from-teal-500/10 to-transparent blur-2xl" />

        {/* Brand Header */}
        <div className="relative mb-6 text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 shadow-md shadow-teal-500/25 ring-1 ring-teal-600/10 transition-transform duration-200 group-hover:scale-105">
              <Activity className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight text-slate-900">MediVoice</span>
          </Link>

          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[10px] font-semibold text-teal-700">
              {badge}
            </span>
          </div>

          <h1 className="text-xl font-bold tracking-tight text-slate-900">{title}</h1>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>

        {/* Main Content */}
        <div className="relative">{children}</div>

        {/* Footer */}
        {footer && <div className="mt-6 border-t border-slate-100 pt-4 text-center">{footer}</div>}
      </div>
    </motion.div>
  );
}
