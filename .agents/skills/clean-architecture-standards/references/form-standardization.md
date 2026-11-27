# Form Standardization Reference

Every form in the application must strictly follow this 4-step implementation pattern. Never use raw `useState` for multiple form inputs or manual `if (!name)` validation checks.

---

## 1. Zod Validation Schema (`src/lib/validations/<domain>.ts`)

```typescript
import { z } from 'zod';

export const patientFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Full name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .regex(/^[\d\+\-\(\)\s]{7,25}$/, 'Please enter a valid phone number'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
});

export type PatientFormInput = z.infer<typeof patientFormSchema>;
```

---

## 2. Custom Form Hook (`src/hooks/use<Domain>Form.ts`)

```typescript
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { patientFormSchema, type PatientFormInput } from '@/lib/validations/patient';
import { INITIAL_PATIENT_FORM } from '@/constants/patients';
import { api } from '@/lib/api';
import type { UsePatientFormProps, UsePatientFormReturn } from '@/types/patients';

export function usePatientForm({
  clinicId,
  onCreated,
  onClose,
}: UsePatientFormProps): UsePatientFormReturn {
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit: rhfHandleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PatientFormInput>({
    resolver: zodResolver(patientFormSchema),
    defaultValues: INITIAL_PATIENT_FORM,
    mode: 'onTouched',
  });

  const onSubmit = async (data: PatientFormInput) => {
    if (!clinicId) {
      setServerError('Clinic ID missing.');
      return;
    }
    setServerError(null);
    try {
      await api.createPatient(clinicId, data);
      reset();
      onCreated();
      onClose();
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : 'Failed to create patient.');
    }
  };

  const handleClose = () => {
    reset();
    setServerError(null);
    onClose();
  };

  return {
    register,
    handleSubmit: rhfHandleSubmit(onSubmit),
    errors,
    serverError,
    isSubmitting,
    handleClose,
    reset,
  };
}
```

---

## 3. Sub-Component Decomposition (`src/components/...`)

Split fields and actions into dedicated sub-components:
- `PatientFormFields.tsx`: Clean inputs with `errors.name?.message` and red highlight borders.
- `PatientFormActions.tsx`: Cancel button and submit button with `isSubmitting` spinner state.

---

## 4. Top-Level Form / Modal Component

```typescript
'use client';

import { Modal } from '@/components/dashboard/modal/Modal';
import { useAuth } from '@/lib/auth';
import { usePatientForm } from '@/hooks/usePatientForm';
import { PatientFormFields } from './PatientFormFields';
import { PatientFormActions } from './PatientFormActions';
import type { AddPatientModalProps } from '@/types/patients';

export function AddPatientModal({ open, onClose, onCreated }: AddPatientModalProps) {
  const { clinicId } = useAuth();
  const {
    register,
    handleSubmit,
    errors,
    serverError,
    isSubmitting,
    handleClose,
  } = usePatientForm({ clinicId, onCreated, onClose });

  return (
    <Modal open={open} onClose={handleClose} title="Add New Patient" size="md">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {serverError && (
          <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-medium">
            {serverError}
          </div>
        )}
        <PatientFormFields register={register} errors={errors} />
        <PatientFormActions onClose={handleClose} isSubmitting={isSubmitting} />
      </form>
    </Modal>
  );
}
```
