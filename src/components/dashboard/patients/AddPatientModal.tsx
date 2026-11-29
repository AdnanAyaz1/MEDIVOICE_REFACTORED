'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Modal } from '@/components/ui/modal/Modal';
import { api } from '@/lib/api-client';
import { patientFormSchema, type PatientFormInput } from '@/lib/validations/patient';
import { PatientFormFields } from './PatientFormFields';
import { PatientFormActions } from './PatientFormActions';
import type { AddPatientModalProps, CreatePatientResponse } from '@/types/patients';

export function AddPatientModal({ open, onClose, onCreated }: AddPatientModalProps) {
  const {
    register,
    handleSubmit: rhfHandleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PatientFormInput>({
    resolver: zodResolver(patientFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      dateOfBirth: '',
      address: '',
      medicalNotes: '',
    },
    mode: 'onTouched',
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  const onSubmit = async (values: PatientFormInput) => {
    const data = await api.post<CreatePatientResponse>('/api/patients', {
      body: values,
      showSuccess: true,
      successMessage: 'Patient added successfully!',
      errorMessage: 'Failed to add patient.',
    });

    if (data?.patient) {
      onCreated?.(data.patient);
      handleClose();
    }
  };

  return (
    <Modal open={open} onClose={handleClose} title="Add New Patient" size="md">
      <form onSubmit={rhfHandleSubmit(onSubmit)} noValidate className="space-y-4">
        <PatientFormFields register={register} errors={errors} />
        <PatientFormActions onClose={handleClose} isSubmitting={isSubmitting} />
      </form>
    </Modal>
  );
}
