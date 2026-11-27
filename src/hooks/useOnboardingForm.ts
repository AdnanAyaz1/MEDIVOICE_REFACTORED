'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { clinicOnboardingSchema, type ClinicOnboardingInput } from '@/lib/validations/clinic';
import { DEFAULT_CLINIC_ONBOARDING } from '@/constants/onboarding';
import { api } from '@/lib/api-client';
import type { UseOnboardingFormReturn, ClinicOnboardingResponse } from '@/types';

export function useOnboardingForm(): UseOnboardingFormReturn {
  const router = useRouter();

  const {
    register,
    handleSubmit: rhfHandleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ClinicOnboardingInput>({
    resolver: zodResolver(clinicOnboardingSchema),
    defaultValues: DEFAULT_CLINIC_ONBOARDING,
    mode: 'onTouched',
  });

  const onSubmit = async (data: ClinicOnboardingInput) => {
    const result = await api.post<ClinicOnboardingResponse>(
      '/api/onboarding',
      data,
      {
        showError: true,
        showSuccess: true,
        successMessage: 'Clinic onboarded successfully!',
      }
    );

    if (!result) return;

    reset();
    router.push('/dashboard/billing');
  };

  const handleSubmit = rhfHandleSubmit(onSubmit);

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    reset,
  };
}
