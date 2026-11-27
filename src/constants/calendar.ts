import type { Variants } from 'framer-motion';
import type { CalendarFilterOption } from '@/types';

export const CALENDAR_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const CALENDAR_PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: CALENDAR_EASE },
  },
};

export const CALENDAR_FILTER_OPTIONS: CalendarFilterOption[] = [
  { label: 'All Statuses', value: 'all' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Scheduled', value: 'scheduled' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
];

export const STATUS_EVENT_STYLES: Record<
  string,
  {
    bg: string;
    border: string;
    text: string;
    badgeBg: string;
    badgeText: string;
    label: string;
  }
> = {
  confirmed: {
    bg: 'rgba(16, 185, 129, 0.12)',
    border: '#10b981',
    text: '#065f46',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    badgeText: 'text-emerald-700',
    label: 'Confirmed',
  },
  scheduled: {
    bg: 'rgba(13, 148, 136, 0.12)',
    border: '#0d9488',
    text: '#115e59',
    badgeBg: 'bg-teal-50 text-teal-700 border-teal-200',
    badgeText: 'text-teal-700',
    label: 'Scheduled',
  },
  completed: {
    bg: 'rgba(100, 116, 139, 0.1)',
    border: '#94a3b8',
    text: '#334155',
    badgeBg: 'bg-slate-100 text-slate-600 border-slate-200',
    badgeText: 'text-slate-600',
    label: 'Completed',
  },
  cancelled: {
    bg: 'rgba(244, 63, 94, 0.1)',
    border: '#f43f5e',
    text: '#9f1239',
    badgeBg: 'bg-rose-50 text-rose-600 border-rose-200',
    badgeText: 'text-rose-600',
    label: 'Cancelled',
  },
};
