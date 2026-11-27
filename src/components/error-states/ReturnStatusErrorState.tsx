'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import type { ReturnStatusErrorStateProps } from '@/types/billing';

export function ReturnStatusErrorState({ error, onReturn }: ReturnStatusErrorStateProps) {
  return (
    <div className="max-w-md mx-auto text-center space-y-6 py-12">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
        <AlertTriangle className="w-7 h-7" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Verification Notice</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {error || 'Unable to retrieve your checkout status.'}
        </p>
      </div>

      <div className="pt-2">
        {onReturn ? (
          <button
            type="button"
            onClick={onReturn}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800 transition cursor-pointer"
          >
            <span>Return to Billing</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <Link
            href="/dashboard/billing"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-slate-800 transition"
          >
            <span>Return to Billing</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
