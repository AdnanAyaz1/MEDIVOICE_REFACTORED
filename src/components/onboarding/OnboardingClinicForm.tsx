'use client';

import { motion } from 'framer-motion';
import { Building2, Mail, Phone, MapPin, FileText } from 'lucide-react';
import { useOnboardingForm } from '@/hooks/useOnboardingForm';
import { Input } from '@/components/ui/input';
import { AuthButton } from '@/components/auth/AuthButton';

export function OnboardingClinicForm() {
  const { register, handleSubmit, errors, isSubmitting } = useOnboardingForm();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[500px]"
    >
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 p-6 sm:p-8 backdrop-blur-xl shadow-xl shadow-slate-200/60">
        {/* Top Glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-gradient-to-b from-teal-500/10 to-transparent blur-2xl" />

        {/* Card Header */}
        <div className="relative mb-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[10px] font-semibold text-teal-700">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
              Practice Profile
            </span>
          </div>

          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Set Up Your Clinic
          </h1>
          <p className="mt-1 text-xs text-slate-500 leading-relaxed">
            Provide your clinic details so your autonomous AI receptionist can be configured accurately.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Clinic Name */}
          <Input
            label="Clinic / Practice Name"
            placeholder="e.g. Metro Health Family Clinic"
            icon={Building2}
            error={errors.name?.message}
            required
            {...register('name')}
          />

          {/* Clinic Email */}
          <Input
            label="Clinic Contact Email"
            type="email"
            placeholder="contact@metrohealth.com"
            icon={Mail}
            error={errors.email?.message}
            hint="Optional"
            {...register('email')}
          />

          {/* Clinic Phone */}
          <Input
            label="Clinic Phone Number"
            type="tel"
            placeholder="+1 (555) 234-5678"
            icon={Phone}
            error={errors.phone?.message}
            hint="Optional"
            {...register('phone')}
          />

          {/* Address */}
          <Input
            label="Physical Address"
            placeholder="123 Medical Center Blvd, Suite 400"
            icon={MapPin}
            error={errors.address?.message}
            hint="Optional"
            {...register('address')}
          />

          {/* Specialty / Description */}
          <Input
            label="Specialty / Description"
            placeholder="e.g. Primary care, pediatrics, and preventive medicine"
            icon={FileText}
            error={errors.description?.message}
            hint="Optional"
            {...register('description')}
          />

          {/* Submit Button */}
          <div className="pt-2">
            <AuthButton
              isLoading={isSubmitting}
              loadingText="Saving clinic details..."
            >
              Complete Onboarding
            </AuthButton>
          </div>

          <p className="text-center text-[10px] text-slate-400 leading-relaxed pt-1">
            You can always update these practice settings anytime from your dashboard.
          </p>
        </form>
      </div>
    </motion.div>
  );
}
