'use client';

import Link from 'next/link';
import { ShieldCheck, PhoneCall, CalendarCheck, Zap, ArrowLeft } from 'lucide-react';
import type { AuthLayoutProps } from '@/types';
import { AUTH_FEATURE_PILLS, AUTH_TESTIMONIAL } from '@/constants';

const ICON_MAP = {
  CalendarCheck,
  ShieldCheck,
  Zap,
  PhoneCall,
};

const COLOR_MAP = {
  teal: 'text-teal-600',
  emerald: 'text-emerald-600',
  cyan: 'text-cyan-600',
};

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen w-full bg-slate-50 text-slate-900 selection:bg-teal-500 selection:text-white">
      {/* Background subtle radial accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-teal-500/[0.07] blur-[140px]" />
        <div className="absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-500/[0.05] blur-[140px]" />
        <div className="absolute -bottom-40 left-1/3 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.04] blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d948808_1px,transparent_1px),linear-gradient(to_bottom,#0d948808_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* Back to Home Link */}
      <div className="absolute top-6 left-6 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-sm backdrop-blur-md transition-all duration-200 hover:border-slate-300 hover:bg-white hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Home</span>
        </Link>
      </div>

      <div className="relative z-10 flex flex-1 flex-col lg:flex-row">
        {/* Left Hero Panel (Desktop) */}
        <div className="hidden lg:flex lg:w-1/2 xl:w-5/12 flex-col justify-between p-12 lg:p-16 border-r border-slate-200/80 bg-white/70 backdrop-blur-md">
          {/* Top Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 shadow-md shadow-teal-500/20 ring-1 ring-teal-600/10">
              <PhoneCall className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-slate-900">MediVoice</span>
              <p className="text-[11px] font-semibold text-teal-600">Clinical Reception AI</p>
            </div>
          </div>

          {/* Middle Pitch & Live Demo Pill */}
          <div className="my-auto max-w-md space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
              24/7 Reception Active
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl leading-tight">
              Transform your clinic&apos;s phone lines into an autonomous advantage.
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed">
              Handle thousands of patient inquiries, schedule complex appointments, and triage medical calls around the clock with sub-second voice latency.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {AUTH_FEATURE_PILLS.map((pill) => {
                const IconComp = ICON_MAP[pill.icon as keyof typeof ICON_MAP] ?? PhoneCall;
                const colorClass = COLOR_MAP[pill.color as keyof typeof COLOR_MAP] ?? 'text-teal-600';
                return (
                  <div key={pill.label} className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 p-3 shadow-sm">
                    <IconComp className={`h-4 w-4 ${colorClass} flex-shrink-0`} />
                    <span className="text-xs font-medium text-slate-700">{pill.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Clinical Testimonial */}
          <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-md">
            <p className="text-xs italic text-slate-600 leading-relaxed">
              &ldquo;{AUTH_TESTIMONIAL.quote}&rdquo;
            </p>
            <div className="mt-3 flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-100 text-[11px] font-bold text-teal-800">
                {AUTH_TESTIMONIAL.initials}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">{AUTH_TESTIMONIAL.author}</p>
                <p className="text-[10px] text-slate-500">{AUTH_TESTIMONIAL.clinic}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Container */}
        <div className="relative flex flex-1 items-center justify-center p-6 sm:p-10 lg:p-16">
          <div className="w-full max-w-md flex justify-center">{children}</div>
        </div>
      </div>
    </div>
  );
}
