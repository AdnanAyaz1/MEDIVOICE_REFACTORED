'use client';

import { CheckCircle2 } from 'lucide-react';
import { ClinicProfileSection } from './ClinicProfileSection';
import { SettingsSkeleton } from '@/components/skeletons';
import { Button } from '@/components/ui/button';
import { useClinicSettings } from '@/hooks';

export function GeneralSettings() {
  const {
    register,
    handleSubmit,
    errors,
    loading,
    saving,
    saved,
  } = useClinicSettings();

  if (loading) {
    return <SettingsSkeleton />;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Clinic Profile */}
      <ClinicProfileSection
        register={register}
        errors={errors}
      />

      {/* Save Action */}
      <div className="flex justify-end">
        <Button
          type="submit"
          variant="teal"
          size="lg"
          isLoading={saving}
          loadingText="Saving..."
          leftIcon={saved ? <CheckCircle2 className="w-4 h-4" /> : undefined}
        >
          {saved ? 'Saved!' : 'Save Changes'}
        </Button>
      </div>
    </form>
  );
}
