import type { Variants } from 'framer-motion';
import type { PatientFormData } from '@/types';

export const PATIENTS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const PATIENTS_PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: PATIENTS_EASE },
  },
};

export const INITIAL_PATIENT_FORM: PatientFormData = {
  name: '',
  phone: '',
  email: '',
  dateOfBirth: '',
  address: '',
  medicalNotes: '',
};

const alignOptions = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
};

export const PATIENTS_TABLE_COLUMNS = [
  { key: 'patient', label: 'Patient', align: alignOptions.left, sortKey: 'name' },
  { key: 'contact', label: 'Contact', align: alignOptions.left, sortKey: 'phone' },
  { key: 'dob', label: 'Date of Birth', align: alignOptions.left, sortKey: 'dateOfBirth' },
  { key: 'activity', label: 'Activity', align: alignOptions.left },
  { key: 'added', label: 'Added', align: alignOptions.left, sortKey: 'createdAt' },
  { key: 'actions', label: 'Actions', align: alignOptions.right },
] as const;

export const PATIENTS_SEARCH_FIELDS = [
  'name',
  'patientId',
  'phone',
  'email',
  'address',
] as const;
