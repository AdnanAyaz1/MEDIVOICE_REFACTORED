'use client';

import {
  CALENDAR_DEFAULT_STATUS,
  CALENDAR_TIMEGRID_DAY_VIEW,
  CALENDAR_TIMEGRID_EXPANDED_MIN_DURATION,
  CALENDAR_TIMEGRID_PREFIX,
  CALENDAR_UNKNOWN_PATIENT,
  STATUS_EVENT_STYLES,
} from '@/constants';
import type { CalendarEventCardProps } from '@/types';
import { Clock, User } from 'lucide-react';

export function CalendarEventCard({ eventInfo }: CalendarEventCardProps) {
  /*
   * Example `eventInfo` passed by FullCalendar:
   * {
   *   timeText: "10:00a - 10:45a", // or "10a" in dayGridMonth
   *   view: { type: "timeGridWeek" }, // "dayGridMonth" | "timeGridWeek" | "timeGridDay"
   *   event: {
   *     title: "Sarah Johnson",
   *     extendedProps: {
   *       patientName: "Sarah Johnson",
   *       status: "confirmed",
   *       duration: 45,
   *       reason: "Annual Checkup"
   *     }
   *   }
   * }
   */
  const props = eventInfo.event.extendedProps;
  const status = props?.status || CALENDAR_DEFAULT_STATUS;
  // Resolves color tokens, e.g. { bg: "rgba(16, 185, 129, 0.12)", border: "#10b981", text: "#065f46", label: "Confirmed" }
  const style = STATUS_EVENT_STYLES[status] || STATUS_EVENT_STYLES[CALENDAR_DEFAULT_STATUS];
  const timeText = eventInfo.timeText;
  const patientName = props?.patientName || eventInfo.event.title || CALENDAR_UNKNOWN_PATIENT;
  // True for Week ("timeGridWeek") and Day ("timeGridDay") views; false for Month ("dayGridMonth")
  const isTimeGrid = eventInfo.view.type.startsWith(CALENDAR_TIMEGRID_PREFIX);
  const duration = Number(props?.duration ?? 30);

  // Compact time-slot card for Week/Day views (expands with status badge + reason when >= 45m or in Day view)
  if (isTimeGrid) {
    // Full stacked card for Month view ("dayGridMonth"): [Status Badge + Time] -> [Patient Name] -> [Reason]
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
        {(duration >= CALENDAR_TIMEGRID_EXPANDED_MIN_DURATION ||
          eventInfo.view.type === CALENDAR_TIMEGRID_DAY_VIEW) && (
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

  // Full stacked card for Month view ("dayGridMonth"): [Status Badge + Time] -> [Patient Name] -> [Reason]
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
}
