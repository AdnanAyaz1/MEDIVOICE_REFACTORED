import type { CallRecord, Appointment } from './dashboard';
import type { Patient } from './patients';
import type { Document } from './knowledge';

export interface UseApiQueryOptions<T> {
  clinicId: string | null;
  fetcher: (clinicId: string) => Promise<T>;
  enabled?: boolean;
}

export interface UseApiQueryResult<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}


export interface AppointmentsResponse {
  appointments: Appointment[];
  total: number;
}

export interface CallsResponse {
  calls: (CallRecord & {
    id: string;
    patientPhone: string;
    summary?: string;
  })[];
  total: number;
}

export interface DocumentsResponse {
  documents: Document[];
  total: number;
}

export interface PatientsResponse {
  patients: Patient[];
  total: number;
}
