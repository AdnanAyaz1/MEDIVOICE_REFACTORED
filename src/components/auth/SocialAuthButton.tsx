'use client';

import { Loader2 } from 'lucide-react';
import type { SocialAuthButtonProps } from '@/types';
import { GoogleIcon } from './GoogleIcon';

export function SocialAuthButton({
  children,
  provider = 'google',
  isLoading = false,
  loadingText = 'Connecting to Google...',
  className = '',
  disabled,
  ...props
}: SocialAuthButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      className={`relative flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-slate-50/80 hover:text-slate-900 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin text-teal-600" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          {provider === 'google' && <GoogleIcon className="h-4 w-4 shrink-0" />}
          <span>{children || 'Continue with Google'}</span>
        </>
      )}
    </button>
  );
}
