'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { STATUS_EVENT_STYLES } from '@/constants';
import { api } from '@/lib/api-client';
import { buildTableQueryString } from '@/lib/table-query';
import type {
  Appointment,
  AppointmentsListResponse,
  CalendarEventProps,
} from '@/types';

export function useCalendarView() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const requestIdRef = useRef(0);

  const fetchAppointments = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    const query = buildTableQueryString({
      skip: 0,
      take: 200,
      filters: { status: statusFilter },
    });

    const data = await api.get<AppointmentsListResponse>(
      `/api/appointments?${query}`,
      {
        errorMessage: 'Failed to load calendar appointments.',
      }
    );

    if (requestId !== requestIdRef.current) return;

    if (data?.appointments) {
      setAppointments(data.appointments);
    }
    setIsLoading(false);
  }, [statusFilter]);

  useEffect(() => {
    void fetchAppointments();
  }, [fetchAppointments]);

  const events: CalendarEventProps[] = useMemo(() => {
    return appointments.map((apt) => {
      const style = STATUS_EVENT_STYLES[apt.status] || STATUS_EVENT_STYLES.scheduled;
      const startMs = new Date(apt.date).getTime();
      const endIso = new Date(startMs + (apt.duration || 30) * 60_000).toISOString();

      return {
        id: apt.id,
        title: apt.patientName,
        start: apt.date,
        end: endIso,
        backgroundColor: style.bg,
        borderColor: style.border,
        textColor: style.text,
        extendedProps: {
          appointment: apt,
          patientName: apt.patientName,
          patientPhone: apt.patientPhone,
          status: apt.status,
          duration: apt.duration,
          reason: apt.reason,
        },
      };
    });
  }, [appointments]);

  const handleSelectAppointment = useCallback((apt: Appointment) => {
    setSelectedAppointment(apt);
  }, []);

  const closeAppointmentModal = useCallback(() => {
    setSelectedAppointment(null);
  }, []);

  return {
    appointments,
    events,
    isLoading,
    statusFilter,
    handleStatusFilter: setStatusFilter,
    selectedAppointment,
    handleSelectAppointment,
    closeAppointmentModal,
    refetchCalendar: fetchAppointments,
  };
}
