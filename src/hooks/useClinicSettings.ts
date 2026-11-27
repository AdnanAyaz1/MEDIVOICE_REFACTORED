'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { DEFAULT_CLINIC_SETTINGS } from '@/constants/settings';
import { api } from '@/lib/api-client';
import { clinicSettingsSchema, type ClinicSettingsInput } from '@/lib/validations/settings';
import type { ClinicApiResponse, ClinicUpdateResponse } from '@/types/settings';

export function useClinicSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit: rhfHandleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClinicSettingsInput>({
    resolver: zodResolver(clinicSettingsSchema),
    defaultValues: DEFAULT_CLINIC_SETTINGS,
    mode: 'onTouched',
  });

  useEffect(() => {
    async function loadClinic() {
      const data = await api.get<ClinicApiResponse>('/api/clinic', {
        errorMessage: 'Failed to load clinic details.',
      });

      if (data?.clinic) {
        reset({
          name: data.clinic.name || '',
          email: data.clinic.email || '',
          phone: data.clinic.phone || '',
          address: data.clinic.address || '',
          description: data.clinic.description || '',
        });
      }

      setLoading(false);
    }

    void loadClinic();
  }, [reset]);

  const onSubmit = async (data: ClinicSettingsInput) => {
    setSaving(true);
    const res = await api.patch<ClinicUpdateResponse>(
      '/api/clinic',
      {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
        description: data.description,
      },
      {
        showSuccess: true,
        successMessage: 'Clinic details updated successfully!',
        errorMessage: 'Failed to update clinic details.',
      }
    );

    if (res) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }

    setSaving(false);
  };

  const handleSubmit = rhfHandleSubmit(onSubmit);

  return {
    register,
    handleSubmit,
    errors,
    loading,
    saving,
    saved,
    reset,
  };
}
