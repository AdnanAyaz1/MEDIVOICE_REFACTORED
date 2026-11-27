export interface DashboardStats {
  totalCalls: number;
  totalAppointments: number;
  totalDocuments: number;
  activePatients: number;
}

export interface RecentCall {
  id: string;
  patientPhone: string;
  duration: number;
  outcome: string;
  summary?: string;
  createdAt: string;
}

export interface UpcomingAppointment {
  id: string;
  patientName: string;
  patientPhone: string;
  date: string;
  status: string;
}

export interface StatCardConfig {
  key: keyof DashboardStats;
  label: string;
  icon: string;
  change?: { value: string; positive: boolean };
  color: 'teal' | 'emerald' | 'amber' | 'violet';
}

export interface QuickAction {
  label: string;
  href: string;
  icon: string;
  description: string;
}

export interface ActivityItem {
  id: string;
  type: 'call' | 'appointment';
  title: string;
  subtitle: string;
  meta: string;
  timestamp: string;
  outcome?: string;
  status?: string;
}

export interface PerformanceMetrics {
  successRate: number;
  avgDuration: number;
  callsToday: number;
  appointmentsToday: number;
}

export interface DashboardShellProps {
  children: React.ReactNode;
}

export interface DashboardLayoutProps {
  children: React.ReactNode;
}

export interface PerformanceCardProps {
  label: string;
  value: number;
  suffix?: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: { value: string; positive: boolean };
}

// ── Chart Types ─────────────────────────────────────────────
export interface CallRecord {
  createdAt: string;
  outcome: string;
  duration: number;
}

export interface AppointmentRecord {
  date: string;
}

export interface ChartProps {
  calls: CallRecord[];
  appointments: AppointmentRecord[];
}

export interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string }>;
  label?: string;
}

export interface OutcomePieChartProps {
  calls: CallRecord[];
}

export interface WeeklyBarChartProps {
  calls: CallRecord[];
}

// ── Table Types ─────────────────────────────────────────────
export interface DataTableColumn<T> {
  key: string;
  header: string;
  className?: string;
  render?: (row: T, index: number) => React.ReactNode;
}

export interface DataTableProps<T extends object> {
  columns: DataTableColumn<T>[];
  data: T[];
  isLoading?: boolean;
  skeletonRows?: number;
  onRowClick?: (row: T, index: number) => void;
  emptyMessage?: string;
  emptyIcon?: React.ReactNode;
  className?: string;
}

export interface DashboardOverviewStats {
  totalCalls: number;
  completedCalls: number;
  totalPatients: number;
  avgDuration: number;
  totalAppointments: number;
  totalDocuments: number;
}

export interface DashboardOverviewCardsProps {
  stats: DashboardOverviewStats;
}

export interface RecentCallsCardProps {
  calls: import('./calls').Call[];
}

export interface UpcomingAppointmentsCardProps {
  appointments: Appointment[];
}

export interface PeakHourItem {
  hour: string;
  calls: number;
}

export interface DashboardTodayStats {
  callsToday: number;
  appointmentsToday: number;
  totalDocuments: number;
}

export interface PeakHoursChartProps {
  data: PeakHourItem[];
}

export interface TodaySummaryCardProps {
  today: DashboardTodayStats;
}

export interface PerformanceGridCardProps {
  stats: DashboardOverviewStats;
}

// ── Calendar Types ──────────────────────────────────────────
import type { Appointment } from './appointments';
export type { Appointment };

import type { CalendarViewProps, CalendarViewMode as ViewMode, CalendarStatusTheme as AppointmentStatusTheme } from './calendar';
export type { CalendarViewProps, ViewMode, AppointmentStatusTheme };

export interface PageHeaderProps {
  title: string;
  description?: string;
  accent?: boolean;
  actions?: React.ReactNode;
  className?: string;
}

export interface DashboardOverviewStats {
  totalCalls: number;
  completedCalls: number;
  totalPatients: number;
  avgDuration: number;
  totalAppointments: number;
  totalDocuments: number;
}

export interface DashboardOverviewCardsProps {
  stats: DashboardOverviewStats;
}

export interface RecentCallsCardProps {
  calls: import('./calls').Call[];
}

export interface UpcomingAppointmentsCardProps {
  appointments: Appointment[];
}

export interface PeakHourItem {
  hour: string;
  calls: number;
}

export interface DashboardTodayStats {
  callsToday: number;
  appointmentsToday: number;
  totalDocuments: number;
}

export interface PeakHoursChartProps {
  data: PeakHourItem[];
}

export interface TodaySummaryCardProps {
  today: DashboardTodayStats;
}

export interface PerformanceGridCardProps {
  stats: DashboardOverviewStats;
}






