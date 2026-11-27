'use client';

import { Activity } from 'lucide-react';
import Link from 'next/link';
import type { OnboardingLayoutProps } from '@/types';

export function OnboardingLayout({ children }: OnboardingLayoutProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-slate-50 text-slate-900 selection:bg-teal-500 selection:text-white px-4 py-12">
      {/* Background subtle radial accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-teal-500/[0.07] blur-[140px]" />
        <div className="absolute top-1/2 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-500/[0.05] blur-[140px]" />
        <div className="absolute -bottom-40 left-1/3 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.04] blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d948808_1px,transparent_1px),linear-gradient(to_bottom,#0d948808_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10 mb-8 text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-2 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 shadow-md shadow-teal-500/20 ring-1 ring-teal-600/10 transition-transform duration-200 group-hover:scale-105">
            <Activity className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">MediVoice</span>
        </Link>
        <p className="text-xs font-medium text-slate-500">Autonomous Clinical Reception System</p>
      </div>

      <div className="relative z-10 w-full flex justify-center">{children}</div>
    </div>
  );
}
