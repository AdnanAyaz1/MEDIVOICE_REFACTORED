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
  const [appointmentToCancel, setAppointmentToCancel] = useState<Appointment | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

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

  const handleCancelAppointment = useCallback((apt: Appointment) => {
    if (apt.status === 'cancelled') return;
    setAppointmentToCancel(apt);
  }, []);

  const dismissCancelAppointment = useCallback(() => {
    if (!isCancelling) {
      setAppointmentToCancel(null);
    }
  }, [isCancelling]);

  const confirmCancelAppointment = useCallback(async () => {
    if (!appointmentToCancel || appointmentToCancel.status === 'cancelled') return;
    setIsCancelling(true);
    try {
      const data = await api.patch<{ appointment: Appointment }>(
        `/api/appointments/${appointmentToCancel.id}`,
        {
          body: {},
          showSuccess: true,
          successMessage: 'Appointment cancelled.',
          errorMessage: 'Failed to cancel appointment.',
        }
      );

      if (data?.appointment) {
        cacheRef.current = cacheRef.current.map((item) =>
          item?.id === appointmentToCancel.id ? data.appointment : item
        );
        setAppointments((prev) =>
          prev.map((item) => (item.id === appointmentToCancel.id ? data.appointment : item))
        );
        setSelectedAppointment((prev) =>
          prev?.id === appointmentToCancel.id ? data.appointment : prev
        );
        setStats((prev) => ({
          ...prev,
          [appointmentToCancel.status]:
            prev[appointmentToCancel.status] > 0 ? prev[appointmentToCancel.status] - 1 : 0,
          cancelled: prev.cancelled + 1,
        }));
        setAppointmentToCancel(null);
      }
    } finally {
      setIsCancelling(false);
    }
  }, [appointmentToCancel, cacheRef, setAppointments]);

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
    appointmentToCancel,
    isCancelling,
    handleCancelAppointment,
    dismissCancelAppointment,
    confirmCancelAppointment,
  };
}
