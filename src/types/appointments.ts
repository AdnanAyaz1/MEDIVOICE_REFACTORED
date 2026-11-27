export type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  date: string;
  duration: number;
  status: AppointmentStatus;
  reason?: string;
  notes?: string;
  createdAt: string;
}

export interface AppointmentsListResponse {
  appointments: Appointment[];
  total: number;
  stats: AppointmentStats;
}

export interface AppointmentStats {
  total: number;
  confirmed: number;
  scheduled: number;
  completed: number;
  cancelled: number;
}

export type AppointmentsTab = 'calendar' | 'table';

export interface AppointmentStatusConfigItem {
  label: string;
  className: string;
  dotClass: string;
}

export interface AppointmentStatsCardsProps {
  stats: AppointmentStats;
}

export interface AppointmentViewSwitcherProps {
  activeTab: AppointmentsTab;
  onTabChange: (tab: AppointmentsTab) => void;
}

export interface AppointmentInfoCardProps {
  label: string;
  value: string;
}

export interface AppointmentDetailsModalProps {
  appointment: Appointment | null;
  open: boolean;
  onClose: () => void;
}

export interface GetAppointmentColumnsOptions {
  onView: (apt: Appointment) => void;
  onCancel: (apt: Appointment) => void;
}

export interface AppointmentsTableProps {
  appointments: Appointment[];
  onSort?: (sortBy: string | null, sortOrder: 'asc' | 'desc' | null) => void;
  isLoading?: boolean;
  onView: (apt: Appointment) => void;
  onCancel: (apt: Appointment) => void;
}

export interface UseAppointmentsPageReturn {
  appointments: Appointment[];
  calendarEvents: any[];
  isLoading: boolean;
  activeTab: AppointmentsTab;
  setActiveTab: (tab: AppointmentsTab) => void;
  selectedAppointment: Appointment | null;
  setSelectedAppointment: (apt: Appointment | null) => void;
  handleCancel: (apt: Appointment) => Promise<void>;
  stats: AppointmentStats;
  refetch: () => void | Promise<void>;
}
