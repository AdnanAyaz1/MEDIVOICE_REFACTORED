'use client';

import { CalendarEventCard } from '@/components/dashboard/calendar/CalendarEventCard';
import { FULLCALENDAR_CONFIG } from '@/constants';
import { useFullCalendarHandlers } from '@/hooks';
import type { FullCalendarViewProps } from '@/types';
import type { EventContentArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import '../../../styles/fullcalendar.css';

const PLUGINS = [dayGridPlugin, timeGridPlugin, interactionPlugin];
const renderEventContent = (eventInfo: EventContentArg) => (
  <CalendarEventCard eventInfo={eventInfo} />
);

export function FullCalendarView({
  events,
  onSelectAppointment,
  initialView = 'dayGridMonth',
}: FullCalendarViewProps) {
  const { calendarRef, handleEventClick } = useFullCalendarHandlers(onSelectAppointment);

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-4 sm:p-6 overflow-hidden fullcalendar-medivoice">
      <FullCalendar
        ref={calendarRef}
        plugins={PLUGINS}
        initialView={initialView}
        events={events}
        eventClick={handleEventClick}
        eventContent={renderEventContent}
        editable={false}
        selectable={true}
        weekends={true}
        height="auto"
        nowIndicator={true}
        allDaySlot={false}
        {...FULLCALENDAR_CONFIG}
      />
    </div>
  );
}
