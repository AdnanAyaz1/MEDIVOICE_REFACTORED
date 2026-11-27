'use client';

import { Check, X } from 'lucide-react';
import type { PasswordStrengthProps } from '@/types';

export function PasswordStrengthIndicator({ criteria, show }: PasswordStrengthProps) {
  if (!show) return null;

  const items = [
    { label: 'At least 8 characters', valid: criteria.hasMinLength },
    { label: 'Contains a letter', valid: criteria.hasLetter },
    { label: 'Contains a number', valid: criteria.hasNumber },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-2.5 space-y-1.5">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
        Password Requirements
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-1.5 text-[11px]">
            {item.valid ? (
              <Check className="h-3.5 w-3.5 flex-shrink-0 text-emerald-600" />
            ) : (
              <X className="h-3.5 w-3.5 flex-shrink-0 text-slate-300" />
            )}
            <span className={item.valid ? 'text-emerald-700 font-medium' : 'text-slate-400'}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
