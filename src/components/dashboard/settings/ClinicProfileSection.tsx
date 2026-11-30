'use client';

import { FormTextarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import type { ClinicProfileSectionProps } from '@/types/settings';
import { Building2, Mail, MapPin, Phone } from 'lucide-react';

export function ClinicProfileSection({ register, errors }: ClinicProfileSectionProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
          <Building2 className="w-4 h-4 text-[#0d9488]" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">Clinic Profile</h3>
          <p className="text-sm text-slate-500">
            Official practice contact information and details
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {/* Clinic Name */}
        <Input
          label="Clinic Name"
          placeholder="Clinic name"
          required
          icon={Building2}
          error={errors.name?.message}
          {...register('name')}
        />

        {/* Contact Email */}
        <Input
          label="Contact Email"
          type="email"
          placeholder="clinic@example.com"
          icon={Mail}
          error={errors.email?.message}
          {...register('email')}
        />

        {/* Phone */}
        <Input
          label="Phone Number"
          placeholder="+1 (555) 000-0000"
          icon={Phone}
          error={errors.phone?.message}
          {...register('phone')}
        />

        {/* Address */}
        <Input
          label="Physical Address"
          placeholder="Clinic physical address"
          icon={MapPin}
          containerClassName="md:col-span-2"
          error={errors.address?.message}
          {...register('address')}
        />

        {/* Description / Specialty */}
        <FormTextarea
          label="Specialty / Description"
          rows={3}
          placeholder="e.g. Full-service family medical center, urgent care, pediatrics."
          containerClassName="md:col-span-2"
          error={errors.description?.message}
          {...register('description')}
        />
      </div>
    </div>
  );
}
