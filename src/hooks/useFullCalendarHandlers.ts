'use client';

import type { Appointment } from '@/types';
import type { EventClickArg } from '@fullcalendar/core';
import type FullCalendar from '@fullcalendar/react';
import { useCallback, useRef } from 'react';

export function useFullCalendarHandlers(
  onSelectAppointment: (appointment: Appointment) => void
) {
  const calendarRef = useRef<FullCalendar | null>(null);

  const handleEventClick = useCallback(
    (arg: EventClickArg) => {
      const apt = arg.event.extendedProps?.appointment as Appointment | undefined;
      if (apt) {
        onSelectAppointment(apt);
      }
    },
    [onSelectAppointment]
  );

  return { calendarRef, handleEventClick };
}
