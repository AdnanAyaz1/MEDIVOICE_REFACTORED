import type { EventContentArg } from '@fullcalendar/core';
import type { Appointment } from './appointments';

export type CalendarViewType = 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay' | 'listWeek';
export type CalendarViewMode = 'month' | 'day';

export interface CalendarEventProps {
  id: string;
  title: string;
  start: string;
  end?: string;
  backgroundColor: string;
  borderColor: string;
  textColor: string;
  extendedProps: {
    appointment: Appointment;
    patientName: string;
    patientPhone?: string;
    status: string;
    duration: number;
    reason?: string;
  };
}

export interface CalendarFilterOption {
  label: string;
  value: string;
}

export interface FullCalendarViewProps {
  events: CalendarEventProps[];
  onSelectAppointment: (appointment: Appointment) => void;
  initialView?: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay';
}

export interface CalendarEventCardProps {
  eventInfo: EventContentArg;
}

export interface CalendarStatusTheme {
  label: string;
  badge: string;
  dot: string;
  pill: string;
}

export interface CalendarDayCell {
  date: Date;
  isCurrentMonth: boolean;
  dateKey: string;
  isToday: boolean;
}

export interface CalendarWeekStripItem {
  date: Date;
  dayName: string;
  dayNum: number;
  dateKey: string;
  count: number;
  isToday: boolean;
  isSelected: boolean;
}

export interface CalendarViewProps {
  appointments: Appointment[];
  onSelectAppointment: (apt: Appointment) => void;
  onCancelAppointment?: (apt: Appointment) => void;
  className?: string;
}

export interface CalendarToolbarProps {
  viewMode: CalendarViewMode;
  onViewModeChange: (mode: CalendarViewMode) => void;
  currentDateTitle: string;
  subtitle: string;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  statusFilter: string;
  onStatusFilterChange: (val: string) => void;
  durationFilter: string;
  onDurationFilterChange: (val: string) => void;
}

export interface CalendarWeekStripProps {
  weekStrip: CalendarWeekStripItem[];
  onSelectDate: (date: Date) => void;
}

export interface CalendarDayAgendaProps {
  selectedDate: Date;
  appointments: Appointment[];
  totalDayMinutes: number;
  onPrevDay: () => void;
  onNextDay: () => void;
  onSelectAppointment: (apt: Appointment) => void;
  onCancelAppointment?: (apt: Appointment) => void;
  nextDateWithAppointments?: string;
  onJumpToDate?: (dateKey: string) => void;
}

export interface CalendarMonthGridProps {
  calendarDays: CalendarDayCell[];
  selectedDate: Date;
  appointmentsByDate: Map<string, Appointment[]>;
  onSelectDate: (date: Date) => void;
  onExpandDay: (date: Date) => void;
  onSelectAppointment: (apt: Appointment) => void;
}

export interface CalendarDaySidebarProps {
  selectedDate: Date;
  appointments: Appointment[];
  onExpand: () => void;
  onSelectAppointment: (apt: Appointment) => void;
  onCancelAppointment?: (apt: Appointment) => void;
}

export interface UseCalendarViewReturn {
  currentDate: Date;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  viewMode: CalendarViewMode;
  setViewMode: (mode: CalendarViewMode) => void;
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  durationFilter: string;
  setDurationFilter: (val: string) => void;
  filteredAppointments: Appointment[];
  appointmentsByDate: Map<string, Appointment[]>;
  selectedDateKey: string;
  selectedDayAppointments: Appointment[];
  prevMonth: () => void;
  nextMonth: () => void;
  prevDay: () => void;
  nextDay: () => void;
  goToToday: () => void;
  weekStrip: CalendarWeekStripItem[];
  totalDayMinutes: number;
  nextDateWithAppointments?: string;
  calendarDays: CalendarDayCell[];
  monthYearString: string;
  jumpToDate: (dateKey: string) => void;
}
