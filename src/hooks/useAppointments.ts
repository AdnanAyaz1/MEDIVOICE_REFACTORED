'use client';

import { useTableData } from '@/hooks/useTableData';
import { api } from '@/lib/api-client';
import type {
  Appointment,
  AppointmentsListResponse,
  AppointmentStats,
} from '@/types';
import { useCallback, useState } from 'react';

const EMPTY_STATS: AppointmentStats = {
  total: 0,
  confirmed: 0,
  scheduled: 0,
  completed: 0,
  cancelled: 0,
};

const APPOINTMENT_FILTER_KEYS = ['status'] as const;

export function useAppointments() {
  const [stats, setStats] = useState<AppointmentStats>(EMPTY_STATS);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const {
    items: appointments,
    setItems: setAppointments,
    total,
    totalPages,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    cacheRef,
  } = useTableData<Appointment, AppointmentsListResponse>({
    endpoint: '/api/appointments',
    filterKeys: APPOINTMENT_FILTER_KEYS,
    errorMessage: 'Failed to load appointments.',
    extractItems: (data) => data.appointments ?? [],
    extractTotal: (data) => data.total ?? 0,
    onDataFetched: (data) => setStats(data.stats ?? EMPTY_STATS),
  });

  const handleViewAppointment = useCallback((apt: Appointment) => {
    setSelectedAppointment(apt);
  }, []);

  const closeAppointmentModal = useCallback(() => {
    setSelectedAppointment(null);
  }, []);

  const handleCancelAppointment = useCallback(async (apt: Appointment) => {
    if (apt.status === 'cancelled') return;

    const data = await api.patch<{ appointment: Appointment }>(
      `/api/appointments/${apt.id}`,
      {
        body: {},
        showSuccess: true,
        successMessage: 'Appointment cancelled.',
        errorMessage: 'Failed to cancel appointment.',
      }
    );

    if (data?.appointment) {
      cacheRef.current = cacheRef.current.map((item) =>
        item?.id === apt.id ? data.appointment : item
      );
      setAppointments((prev) =>
        prev.map((item) => (item.id === apt.id ? data.appointment : item))
      );
      setSelectedAppointment((prev) =>
        prev?.id === apt.id ? data.appointment : prev
      );
      setStats((prev) => ({
        ...prev,
        [apt.status]: prev[apt.status] > 0 ? prev[apt.status] - 1 : 0,
        cancelled: prev.cancelled + 1,
      }));
    }
  }, [cacheRef, setAppointments]);

  return {
    appointments,
    total,
    totalPages,
    stats,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    selectedAppointment,
    handleViewAppointment,
    closeAppointmentModal,
    handleCancelAppointment,
  };
}
