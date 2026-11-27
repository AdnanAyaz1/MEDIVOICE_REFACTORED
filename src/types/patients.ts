import type { UseFormRegister, FieldErrors } from 'react-hook-form';
import type { PatientFormInput } from '@/lib/validations/patient';

export interface Patient {
  id: string;
  patientId: string;
  name: string;
  phone: string;
  email?: string;
  dateOfBirth?: string;
  address?: string;
  insuranceInfo?: Record<string, unknown>;
  medicalNotes?: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    calls: number;
    appointments: number;
  };
}

export interface PatientsListResponse {
  patients: Patient[];
  total: number;
}

export interface CreatePatientResponse {
  patient: Patient;
}

export interface PatientFormData {
  name: string;
  phone: string;
  email?: string;
  dateOfBirth?: string;
  address?: string;
  medicalNotes?: string;
}

export interface PatientInfoCardProps {
  label: string;
  value: string;
}

export interface PatientDetailsModalProps {
  patient: Patient | null;
  open: boolean;
  onClose: () => void;
}

export interface AddPatientModalProps {
  open: boolean;
  onClose: () => void;
  onCreated?: (patient: Patient) => void;
}

export interface UsePatientFormProps {
  clinicId: string | null;
  onCreated: () => void;
  onClose: () => void;
}

export interface UsePatientFormReturn {
  register: UseFormRegister<PatientFormInput>;
  handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  errors: FieldErrors<PatientFormInput>;
  serverError: string | null;
  isSubmitting: boolean;
  handleClose: () => void;
  reset: () => void;
}

export interface PatientFormFieldsProps {
  register: UseFormRegister<PatientFormInput>;
  errors: FieldErrors<PatientFormInput>;
}

export interface PatientFormActionsProps {
  onClose: () => void;
  isSubmitting: boolean;
}

export interface GetPatientColumnsOptions {
  onView: (patient: Patient) => void;
  onDelete: (patient: Patient) => void;
}

export interface PatientsTableProps {
  patients: Patient[];
  onSort?: (sortBy: string | null, sortOrder: 'asc' | 'desc' | null) => void;
  isLoading?: boolean;
  onView: (patient: Patient) => void;
  onDelete: (patient: Patient) => void;
}

export interface UsePatientsPageReturn {
  patients: Patient[];
  isLoading: boolean;
  selectedPatient: Patient | null;
  setSelectedPatient: (patient: Patient | null) => void;
  showAddModal: boolean;
  setShowAddModal: (open: boolean) => void;
  handleDelete: (patient: Patient) => Promise<void>;
  handlePatientCreated: () => void;
  refetch: () => Promise<any> | void;
}

