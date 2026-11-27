'use client';

import { useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import { authClient } from '@/lib/auth/auth-client';

export interface SignUpEmailParams {
  name: string;
  email: string;
  password: string;
  image?: string;
}

export interface BetterAuthError {
  message?: string;
  status?: number;
  statusText?: string;
}

export interface UseBetterSignUpOptions {
  onSuccess?: (data: unknown) => void;
  onError?: (error: BetterAuthError) => void;
  showToast?: boolean;
}

export interface UseBetterSignUpReturn {
  signUp: (params: SignUpEmailParams) => Promise<{ data: unknown; error: BetterAuthError | null }>;
  data: unknown;
  error: BetterAuthError | null;
  isLoading: boolean;
  isSuccess: boolean;
  clearError: () => void;
  reset: () => void;
}

export function useBetterSignUp(options?: UseBetterSignUpOptions): UseBetterSignUpReturn {
  const [data, setData] = useState<unknown>(null);
  const [error, setError] = useState<BetterAuthError | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setIsLoading(false);
    setIsSuccess(false);
  }, []);

  const signUp = useCallback(
    async (params: SignUpEmailParams) => {
      setIsLoading(true);
      setError(null);
      setIsSuccess(false);

      try {
        const { data: resData, error: resError } = await authClient.signUp.email({
          name: params.name,
          email: params.email,
          password: params.password,
          image: params.image,
        });

        if (resError) {
          const errObj: BetterAuthError = {
            message: resError.message || 'Failed to sign up with email.',
            status: resError.status,
            statusText: resError.statusText,
          };
          setError(errObj);
          if (options?.showToast !== false) {
            toast.error(errObj.message || 'Sign up failed');
          }
          options?.onError?.(errObj);
          return { data: null, error: errObj };
        }

        setData(resData);
        setIsSuccess(true);
        if (options?.showToast !== false) {
          toast.success('Account created successfully!');
        }
        options?.onSuccess?.(resData);
        return { data: resData, error: null };
      } catch (err: unknown) {
        const errObj: BetterAuthError = {
          message:
            err instanceof Error ? err.message : 'An unexpected error occurred during sign up.',
        };
        setError(errObj);
        if (options?.showToast !== false) {
          toast.error(errObj.message || 'Sign up failed');
        }
        options?.onError?.(errObj);
        return { data: null, error: errObj };
      } finally {
        setIsLoading(false);
      }
    },
    [options]
  );

  return {
    signUp,
    data,
    error,
    isLoading,
    isSuccess,
    clearError,
    reset,
  };
}
