'use client';

import React from 'react';
import { AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import type { CheckoutErrorStateProps } from '@/types/billing';

export function CheckoutErrorState({ error, onRetry, onCancel }: CheckoutErrorStateProps) {
  return (
    <div className="max-w-md mx-auto rounded-3xl border border-red-200 bg-red-50/70 p-8 text-center space-y-4 shadow-xs">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100 text-red-600">
        <AlertCircle className="w-6 h-6" />
      </div>

      <div className="space-y-1">
        <h3 className="text-base font-bold text-slate-900">Unable to Start Checkout</h3>
        <p className="text-xs text-red-700">{error || 'Missing client secret.'}</p>
      </div>

      <div className="flex items-center justify-center gap-2 pt-2">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-red-700 transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>
        )}

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to plans</span>
          </button>
        )}
      </div>
    </div>
  );
}
