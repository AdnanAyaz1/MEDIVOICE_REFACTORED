'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { STATUS_EVENT_STYLES } from '@/constants';
import { api } from '@/lib/api-client';
import { buildTableQueryString } from '@/lib/table-query';
import type {
  Appointment,
  AppointmentsListResponse,
  CalendarEventProps,
} from '@/types';

export function useCalendarView() {
  const searchParams = useSearchParams();
  const statusFilter = searchParams.get('status') ?? 'all';

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const requestIdRef = useRef(0);

  const fetchAppointments = useCallback(async () => {
    // Increment requestId so stale out-of-order responses are ignored if the filter changes mid-flight
    const requestId = ++requestIdRef.current;
    setIsLoading(true);

    // Example query: "skip=0&take=200&status=confirmed" (or "skip=0&take=200" when statusFilter === "all")
    const query = buildTableQueryString({
      skip: 0,
      take: 200,
      filters: { status: statusFilter },
    });

    /*
     * Example API output (`data`):
     * {
     *   appointments: [
     *     {
     *       id: "apt_01",
     *       patientName: "Sarah Johnson",
     *       patientPhone: "+1-555-0142",
     *       date: "2026-11-30T10:00:00.000Z",
     *       duration: 45,
     *       status: "confirmed",
     *       reason: "Annual Checkup",
     *       createdAt: "2026-11-28T09:15:00.000Z"
     *     }
     *   ],
     *   total: 1
     * }
     */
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

  /*
   * Maps each Appointment into a FullCalendar event object:
   * Input `apt`: { id: "apt_01", patientName: "Sarah Johnson", date: "2026-11-30T10:00:00.000Z", duration: 45, status: "confirmed", reason: "Annual Checkup" }
   * Output event:
   * {
   *   id: "apt_01",
   *   title: "Sarah Johnson",
   *   start: "2026-11-30T10:00:00.000Z",
   *   end: "2026-11-30T10:45:00.000Z",
   *   backgroundColor: "rgba(16, 185, 129, 0.12)",
   *   borderColor: "#10b981",
   *   textColor: "#065f46",
   *   extendedProps: { appointment: apt, patientName: "Sarah Johnson", patientPhone: "+1-555-0142", status: "confirmed", duration: 45, reason: "Annual Checkup" }
   * }
   */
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
    selectedAppointment,
    handleSelectAppointment,
    closeAppointmentModal,
    refetchCalendar: fetchAppointments,
  };
}
