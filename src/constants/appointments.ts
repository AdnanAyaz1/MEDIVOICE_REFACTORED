import type { Variants } from 'framer-motion';
import type { Appointment, AppointmentStatusConfigItem } from '@/types';

export const APPOINTMENT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const APPOINTMENT_PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: APPOINTMENT_EASE },
  },
};

export const APPOINTMENT_STATUS_OPTIONS = [
  { label: 'All Statuses', value: 'all' },
  { label: 'Scheduled', value: 'scheduled' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
] as const;

export const APPOINTMENT_STATUS_CONFIG: Record<
  Appointment['status'],
  AppointmentStatusConfigItem
> = {
  scheduled: {
    label: 'Scheduled',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-400',
  },
  confirmed: {
    label: 'Confirmed',
    className: 'bg-blue-50 text-blue-600 border-blue-200',
    dotClass: 'bg-blue-400',
  },
  completed: {
    label: 'Completed',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-400',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-rose-50 text-rose-600 border-rose-200',
    dotClass: 'bg-rose-400',
  },
};

export const APPOINTMENT_COLUMN_FILTERS = [
  {
    columnId: 'status',
    label: 'Status',
    options: APPOINTMENT_STATUS_OPTIONS.map((o) => ({
      label: o.label,
      value: o.value,
    })),
  },
];

const alignOptions = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
};

export const APPOINTMENTS_TABLE_COLUMNS = [
  { key: 'patient', label: 'Patient', align: alignOptions.left, sortKey: 'patientName' },
  { key: 'reason', label: 'Reason', align: alignOptions.left, sortKey: 'reason' },
  { key: 'schedule', label: 'Schedule', align: alignOptions.left, sortKey: 'date' },
  { key: 'duration', label: 'Duration', align: alignOptions.left, sortKey: 'duration' },
  { key: 'status', label: 'Status', align: alignOptions.left },
  { key: 'actions', label: 'Actions', align: alignOptions.right },
] as const;

export const APPOINTMENTS_SEARCH_FIELDS = [
  'patientName',
  'patientPhone',
  'reason',
  'status',
  'notes',
] as const;
