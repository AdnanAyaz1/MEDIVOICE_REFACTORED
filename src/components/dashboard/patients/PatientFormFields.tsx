'use client';

import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { PatientFormFieldsProps } from '@/types/patients';

export function PatientFormFields({ register, errors }: PatientFormFieldsProps) {
  return (
    <div className="space-y-4">
      {/* Full Name */}
      <Input
        label="Full Name"
        required
        type="text"
        placeholder="e.g. Eleanor Vance"
        error={errors.name?.message}
        {...register('name')}
      />

      {/* Phone & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="Phone Number"
          required
          type="tel"
          placeholder="+1 (555) 234-5678"
          error={errors.phone?.message}
          {...register('phone')}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="patient@example.com"
          error={errors.email?.message}
          {...register('email')}
        />
      </div>

      {/* Date of Birth & Address */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="Date of Birth"
          type="date"
          error={errors.dateOfBirth?.message}
          {...register('dateOfBirth')}
        />

        <Input
          label="Address"
          type="text"
          placeholder="123 Orchard Ave, Suite 200"
          error={errors.address?.message}
          {...register('address')}
        />
      </div>

      {/* Medical Notes */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-700">Medical Notes</label>
        <textarea
          rows={3}
          placeholder="Allergies, chronic conditions, regular medications, or preferred contact time..."
          className={cn(
            'w-full px-3 py-2 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50/70 transition-all outline-none resize-none',
            errors.medicalNotes
              ? 'border-rose-300 bg-rose-50/20 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/10'
              : 'border-slate-200 focus:border-[#0d9488] focus:bg-white focus:ring-2 focus:ring-[rgba(13,148,136,0.1)]'
          )}
          {...register('medicalNotes')}
        />
        {errors.medicalNotes && (
          <p className="text-[11px] font-medium text-rose-500">{errors.medicalNotes.message}</p>
        )}
      </div>
    </div>
  );
}
