'use client';

import { SOCIAL_AUTH_CALLBACKS } from '@/constants/auth';
import { authClient } from '@/lib/auth/auth-client';
import { formatAuthError } from '@/lib/auth/format-auth-error';
import type { UseSocialAuthReturn } from '@/types';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

export function useSocialAuth(): UseSocialAuthReturn {
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const pathname = usePathname();

  useEffect(() => {
    const errorCode = searchParams.get('error');
    if (!errorCode) return;

    const errorDescription = searchParams.get('error_description');
    toast.error(formatAuthError(errorCode, errorDescription));
  }, [searchParams, pathname]);

  const signInWithGoogle = async () => {
    try {
      setIsLoading(true);
      const res = await authClient.signIn.social({
        provider: 'google',
        callbackURL: SOCIAL_AUTH_CALLBACKS.callbackURL,
        newUserCallbackURL: SOCIAL_AUTH_CALLBACKS.newUserCallbackURL,
        errorCallbackURL: pathname || SOCIAL_AUTH_CALLBACKS.defaultErrorCallbackURL,
      });

      if (res?.error) {
        toast.error(res.error.message || 'Failed to connect with Google.');
        setIsLoading(false);
      }
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : 'Failed to connect with Google. Please try again.';
      toast.error(errorMsg);
      setIsLoading(false);
    }
  };

  return {
    isLoading,
    signInWithGoogle,
  };
}
