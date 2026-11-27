import { createClient } from '@/lib/supabase/client';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';
const DEV_CLINIC_ID = process.env.NEXT_PUBLIC_DEV_CLINIC_ID || 'dev-clinic-001';

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  try {
    const supabase = createClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (session?.access_token) {
      return { Authorization: `Bearer ${session.access_token}` };
    }
  } catch {}
  // Fallback for dev mode
  if (
    process.env.NODE_ENV === 'development' ||
    process.env.NEXT_PUBLIC_DEV_AUTH_BYPASS === 'true'
  ) {
    return { Authorization: `Bearer dev-${DEV_CLINIC_ID}` };
  }
  return {};
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const authHeaders = await getAuthHeaders();
  const headers = {
    'Content-Type': 'application/json',
    ...authHeaders,
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });
  const data = await response.json();

  if (!response.ok || data.error) {
    throw new ApiError(
      data.error?.code || 'UNKNOWN_ERROR',
      data.error?.message || 'An unexpected error occurred',
      data.error?.details
    );
  }

  return data.data;
}

export const api = {
  // Calls
  getCalls: (clinicId: string) => request<{ calls: unknown[] }>(`/api/clinics/${clinicId}/calls`),

  getCallDetail: (clinicId: string, callId: string) =>
    request<{ call: unknown }>(`/api/clinics/${clinicId}/calls/${callId}`),

  deleteCall: (clinicId: string, callId: string) =>
    request<{ deleted: boolean }>(`/api/clinics/${clinicId}/calls/${callId}`, { method: 'DELETE' }),

  // Appointments
  getAppointments: (clinicId: string) =>
    request<{ appointments: unknown[] }>(`/api/clinics/${clinicId}/appointments`),

  createAppointment: (clinicId: string, data: Record<string, unknown>) =>
    request<{ appointment: unknown; bookingId?: string }>(`/api/clinics/${clinicId}/appointments`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateAppointment: (clinicId: string, appointmentId: string, data: Record<string, unknown>) =>
    request<{ appointment: unknown }>(`/api/clinics/${clinicId}/appointments/${appointmentId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  cancelAppointment: (clinicId: string, appointmentId: string) =>
    request<{ deleted: boolean }>(`/api/clinics/${clinicId}/appointments/${appointmentId}`, {
      method: 'DELETE',
    }),

  // Clinic
  getClinic: (clinicId: string) =>
    request<{ clinic: Record<string, unknown> }>(`/api/clinics/${clinicId}`),

  updateClinic: (clinicId: string, data: Record<string, unknown>) =>
    request<{ clinic: Record<string, unknown> }>(`/api/clinics/${clinicId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  // Patients
  getPatients: (clinicId: string) =>
    request<{ patients: unknown[] }>(`/api/clinics/${clinicId}/patients`),

  getPatient: (clinicId: string, patientId: string) =>
    request<{ patient: unknown }>(`/api/clinics/${clinicId}/patients/${patientId}`),

  createPatient: (clinicId: string, data: Record<string, unknown>) =>
    request<{ patient: unknown }>(`/api/clinics/${clinicId}/patients`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updatePatient: (clinicId: string, patientId: string, data: Record<string, unknown>) =>
    request<{ patient: unknown }>(`/api/clinics/${clinicId}/patients/${patientId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  deletePatient: (clinicId: string, patientId: string) =>
    request<{ deleted: boolean }>(`/api/clinics/${clinicId}/patients/${patientId}`, {
      method: 'DELETE',
    }),

  // Documents
  getDocuments: (clinicId: string) =>
    request<{ documents: unknown[] }>(`/api/clinics/${clinicId}/documents`),

  getDocument: (clinicId: string, documentId: string) =>
    request<{ document: unknown; processingSteps?: unknown[]; downloadUrl?: string }>(
      `/api/clinics/${clinicId}/documents/${documentId}`
    ),

  downloadDocument: (clinicId: string, documentId: string) =>
    request<{ downloadUrl: string; filename: string; mimeType: string }>(
      `/api/clinics/${clinicId}/documents/${documentId}/download`
    ),

  createDocument: (clinicId: string, data: { title: string; content: string; summary?: string }) =>
    request<{ document: unknown }>(`/api/clinics/${clinicId}/documents`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  uploadDocument: async (clinicId: string, file: File, title?: string) => {
    const formData = new FormData();
    formData.append('file', file);
    if (title) formData.append('title', title);

    const url = `${API_BASE_URL}/api/clinics/${clinicId}/documents/upload`;
    const headers = await getAuthHeaders();

    const response = await fetch(url, { method: 'POST', headers, body: formData });
    const data = await response.json();

    if (!response.ok || data.error) {
      throw new ApiError(
        data.error?.code || 'UPLOAD_ERROR',
        data.error?.message || 'Failed to upload document',
        data.error?.details
      );
    }

    return data.data;
  },

  deleteDocument: (clinicId: string, documentId: string) =>
    request<{ deleted: boolean }>(`/api/clinics/${clinicId}/documents/${documentId}`, {
      method: 'DELETE',
    }),

  // Health
  getHealth: () => request<{ status: string; timestamp: string }>('/api/health'),
};
