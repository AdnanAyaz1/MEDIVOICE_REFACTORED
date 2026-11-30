'use client';

import { useRef, useCallback } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import type { EventClickArg, EventContentArg } from '@fullcalendar/core';
import { Clock, User } from 'lucide-react';
import { STATUS_EVENT_STYLES } from '@/constants';
import type { Appointment, FullCalendarViewProps } from '@/types';

export function FullCalendarView({
  events,
  onSelectAppointment,
  initialView = 'dayGridMonth',
}: FullCalendarViewProps) {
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

  const renderEventContent = useCallback((eventInfo: EventContentArg) => {
    const props = eventInfo.event.extendedProps;
    const status = props?.status || 'scheduled';
    const style = STATUS_EVENT_STYLES[status] || STATUS_EVENT_STYLES.scheduled;
    const timeText = eventInfo.timeText;
    const patientName = props?.patientName || eventInfo.event.title || 'Unknown Patient';
    const isTimeGrid = eventInfo.view.type.startsWith('timeGrid');
    const duration = Number(props?.duration ?? 30);

    if (isTimeGrid) {
      return (
        <div
          className="w-full h-full px-2 py-1 rounded-lg border text-left transition-all duration-150 hover:shadow-md cursor-pointer flex flex-col justify-center overflow-hidden"
          style={{
            backgroundColor: style.bg,
            borderColor: style.border,
            color: style.text,
          }}
        >
          <div className="flex items-center justify-between gap-1.5 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: style.border }}
              />
              <span className="font-semibold text-xs truncate">{patientName}</span>
            </div>
            {timeText && (
              <span className="text-[10px] font-semibold opacity-90 flex-shrink-0 whitespace-nowrap">
                {timeText}
              </span>
            )}
          </div>
          {(duration >= 45 || eventInfo.view.type === 'timeGridDay') && (
            <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
              <span
                className="text-[9px] font-bold uppercase tracking-wider px-1 rounded flex-shrink-0"
                style={{
                  backgroundColor: style.border,
                  color: '#ffffff',
                }}
              >
                {style.label}
              </span>
              {props?.reason && (
                <span className="text-[10px] opacity-80 truncate">{props.reason}</span>
              )}
            </div>
          )}
        </div>
      );
    }

    return (
      <div
        className="w-full h-full p-1 sm:p-1.5 rounded-lg border text-left transition-all duration-150 hover:shadow-md cursor-pointer flex flex-col justify-between overflow-hidden"
        style={{
          backgroundColor: style.bg,
          borderColor: style.border,
          color: style.text,
        }}
      >
        <div className="flex items-center justify-between gap-1 mb-0.5">
          <span
            className="text-[9px] font-bold uppercase tracking-wider px-1 py-0.2 rounded"
            style={{
              backgroundColor: style.border,
              color: '#ffffff',
            }}
          >
            {style.label}
          </span>
          {timeText && (
            <span className="text-[10px] font-semibold opacity-90 flex items-center gap-0.5">
              <Clock className="w-2.5 h-2.5 inline" />
              {timeText}
            </span>
          )}
        </div>
        <div className="font-semibold text-xs truncate flex items-center gap-1">
          <User className="w-3 h-3 flex-shrink-0 opacity-75" />
          <span className="truncate">{patientName}</span>
        </div>
        {props?.reason && (
          <div className="text-[10px] opacity-80 truncate hidden sm:block">
            {props.reason}
          </div>
        )}
      </div>
    );
  }, []);

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-[rgba(13,148,136,0.12)] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-4 sm:p-6 overflow-hidden fullcalendar-medivoice">
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        timeZone="UTC"
        initialView={initialView}
        headerToolbar={{
          left: 'prev,today,next',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        events={events}
        eventClick={handleEventClick}
        eventContent={renderEventContent}
        editable={false}
        selectable={true}
        dayMaxEvents={3}
        weekends={true}
        height="auto"
        aspectRatio={1.6}
        slotMinTime="00:00:00"
        slotMaxTime="24:00:00"
        scrollTime="08:00:00"
        nowIndicator={true}
        allDaySlot={false}
        buttonText={{
          today: 'Today',
          month: 'Month',
          week: 'Week',
          day: 'Day',
        }}
      />

      <style jsx global>{`
        .fullcalendar-medivoice .fc {
          --fc-border-color: rgba(13, 148, 136, 0.08);
          --fc-page-bg-color: transparent;
          --fc-today-bg-color: rgba(13, 148, 136, 0.04);
          font-family: inherit;
        }

        /* Toolbar Header */
        .fullcalendar-medivoice .fc-toolbar {
          margin-bottom: 1.5rem !important;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .fullcalendar-medivoice .fc-toolbar-title {
          font-size: 1.125rem !important;
          font-weight: 700 !important;
          color: #0f172a;
          letter-spacing: -0.02em;
        }

        /* Buttons */
        .fullcalendar-medivoice .fc-button {
          background-color: #ffffff !important;
          border-color: rgba(13, 148, 136, 0.15) !important;
          color: #334155 !important;
          font-size: 0.75rem !important;
          font-weight: 600 !important;
          padding: 0.4rem 0.75rem !important;
          border-radius: 0.625rem !important;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.03);
          transition: all 0.15s ease-in-out;
          text-transform: capitalize;
        }

        .fullcalendar-medivoice .fc-button:hover {
          background-color: rgba(13, 148, 136, 0.06) !important;
          border-color: rgba(13, 148, 136, 0.3) !important;
          color: #0d9488 !important;
        }

        .fullcalendar-medivoice .fc-button-active {
          background-color: #0d9488 !important;
          border-color: #0d9488 !important;
          color: #ffffff !important;
          box-shadow: 0 2px 8px -2px rgba(13, 148, 136, 0.4) !important;
        }

        .fullcalendar-medivoice .fc-button-primary:disabled {
          background-color: #f8fafc !important;
          border-color: #e2e8f0 !important;
          color: #94a3b8 !important;
          opacity: 0.6;
        }

        /* Column Headers */
        .fullcalendar-medivoice .fc-col-header {
          background-color: rgba(248, 250, 252, 0.8);
          border-radius: 0.5rem;
        }

        .fullcalendar-medivoice .fc-col-header-cell {
          padding: 0.5rem 0 !important;
          border-color: rgba(13, 148, 136, 0.08) !important;
        }

        .fullcalendar-medivoice .fc-col-header-cell-cushion {
          color: #475569;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Day Cells */
        .fullcalendar-medivoice .fc-daygrid-day-frame {
          min-height: 90px;
          padding: 4px;
        }

        .fullcalendar-medivoice .fc-daygrid-day-number {
          font-size: 0.75rem;
          font-weight: 600;
          color: #334155;
          padding: 4px 6px !important;
        }

        .fullcalendar-medivoice .fc-day-other .fc-daygrid-day-number {
          color: #94a3b8;
        }

        .fullcalendar-medivoice .fc-day-today .fc-daygrid-day-number {
          background-color: #0d9488;
          color: #ffffff;
          border-radius: 9999px;
          width: 1.5rem;
          height: 1.5rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin: 0.2rem;
        }

        /* Event containers */
        .fullcalendar-medivoice .fc-event {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 1px 2px;
        }

        .fullcalendar-medivoice .fc-event-main {
          height: 100%;
          padding: 0;
        }

        .fullcalendar-medivoice .fc-daygrid-event-harness {
          margin-bottom: 2px;
        }

        .fullcalendar-medivoice .fc-timegrid-slot {
          height: 2.25rem;
        }

        .fullcalendar-medivoice .fc-timegrid-slot-label-cushion {
          font-size: 0.7rem;
          color: #64748b;
          font-weight: 500;
        }

        .fullcalendar-medivoice .fc-timegrid-now-indicator-line {
          border-color: #0d9488;
        }

        .fullcalendar-medivoice .fc-timegrid-now-indicator-arrow {
          border-color: #0d9488;
          border-top-color: transparent;
          border-bottom-color: transparent;
        }
      `}</style>
    </div>
  );
}
