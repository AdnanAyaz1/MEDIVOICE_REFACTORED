'use client';

import React, { useState } from 'react';
import { useCheckoutElements } from '@stripe/react-stripe-js/checkout';

export function useCheckoutForm() {
  const checkoutElements = useCheckoutElements();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (checkoutElements.type !== 'success' || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const result = await checkoutElements.checkout.confirm();

      if (result.type === 'error') {
        setErrorMessage(result.error.message || 'Payment confirmation failed. Please try again.');
        setIsSubmitting(false);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setErrorMessage(message);
      setIsSubmitting(false);
    }
  };

  const isCheckoutLoading = checkoutElements.type === 'loading';
  const hasCheckoutError = checkoutElements.type === 'error';
  const checkoutError = hasCheckoutError ? checkoutElements.error.message : null;

  return {
    isSubmitting,
    errorMessage,
    isCheckoutLoading,
    hasCheckoutError,
    checkoutError,
    handleSubmit,
  };
}
