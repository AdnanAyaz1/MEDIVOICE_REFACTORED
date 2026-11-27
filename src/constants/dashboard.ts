import type { StatCardConfig, QuickAction } from '@/types';
import {
  Phone,
  Calendar,
  FileText,
  Users,
  BookOpen,
  Zap,
} from 'lucide-react';

export const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Phone,
  Calendar,
  FileText,
  Users,
  BookOpen,
  Zap,
};


export const STAT_CARDS: StatCardConfig[] = [
  {
    key: 'totalCalls',
    label: 'Total Calls',
    icon: 'Phone',
    change: { value: '+12% this week', positive: true },
    color: 'teal',
  },
  {
    key: 'totalAppointments',
    label: 'Appointments',
    icon: 'Calendar',
    change: { value: '+5% this week', positive: true },
    color: 'emerald',
  },
  {
    key: 'totalDocuments',
    label: 'Documents',
    icon: 'FileText',
    color: 'amber',
  },
  {
    key: 'activePatients',
    label: 'Active Patients',
    icon: 'Users',
    color: 'violet',
  },
];

export const QUICK_ACTIONS: QuickAction[] = [
  {
    label: 'View Calls',
    href: '/dashboard/calls',
    icon: 'Phone',
    description: 'Review recent call logs',
  },
  {
    label: 'Appointments',
    href: '/dashboard/appointments',
    icon: 'Calendar',
    description: 'Manage bookings',
  },
  {
    label: 'Knowledge Base',
    href: '/dashboard/knowledge',
    icon: 'BookOpen',
    description: 'Update agent knowledge',
  },
  {
    label: 'Documents',
    href: '/dashboard/knowledge',
    icon: 'FileText',
    description: 'Manage uploaded files',
  },
];

export const COLOR_MAP = {
  teal: {
    bg: 'from-[rgba(13,148,136,0.12)] to-[rgba(13,148,136,0.06)]',
    border: 'border-[rgba(13,148,136,0.1)]',
    text: 'text-[#0d9488]',
    hoverShadow: 'group-hover:shadow-[0_0_16px_-4px_rgba(13,148,136,0.25)]',
    hoverBg: 'group-hover:from-[rgba(13,148,136,0.18)] group-hover:to-[rgba(13,148,136,0.1)]',
  },
  emerald: {
    bg: 'from-[rgba(16,185,129,0.12)] to-[rgba(16,185,129,0.06)]',
    border: 'border-[rgba(16,185,129,0.1)]',
    text: 'text-emerald-600',
    hoverShadow: 'group-hover:shadow-[0_0_16px_-4px_rgba(16,185,129,0.25)]',
    hoverBg: 'group-hover:from-[rgba(16,185,129,0.18)] group-hover:to-[rgba(16,185,129,0.1)]',
  },
  amber: {
    bg: 'from-[rgba(245,158,11,0.12)] to-[rgba(245,158,11,0.06)]',
    border: 'border-[rgba(245,158,11,0.1)]',
    text: 'text-amber-600',
    hoverShadow: 'group-hover:shadow-[0_0_16px_-4px_rgba(245,158,11,0.25)]',
    hoverBg: 'group-hover:from-[rgba(245,158,11,0.18)] group-hover:to-[rgba(245,158,11,0.1)]',
  },
  violet: {
    bg: 'from-[rgba(139,92,246,0.12)] to-[rgba(139,92,246,0.06)]',
    border: 'border-[rgba(139,92,246,0.1)]',
    text: 'text-violet-600',
    hoverShadow: 'group-hover:shadow-[0_0_16px_-4px_rgba(139,92,246,0.25)]',
    hoverBg: 'group-hover:from-[rgba(139,92,246,0.18)] group-hover:to-[rgba(139,92,246,0.1)]',
  },
} as const;

export const CHART_COLORS = {
  teal: '#0d9488',
  tealLight: '#14b8a6',
  emerald: '#10b981',
  amber: '#f59e0b',
  rose: '#f43f5e',
  slate: '#94a3b8',
} as const;

export const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export const STATUS_THEMES: Record<
  string,
  { label: string; badge: string; dot: string; pill: string }
> = {
  confirmed: {
    label: 'Confirmed',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-500',
    pill: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  scheduled: {
    label: 'Scheduled',
    badge: 'bg-teal-50 text-teal-700 border-teal-200',
    dot: 'bg-teal-500',
    pill: 'bg-teal-50 hover:bg-teal-100 text-teal-800 border-teal-200',
  },
  completed: {
    label: 'Completed',
    badge: 'bg-slate-100 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
    pill: 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200',
  },
  cancelled: {
    label: 'Cancelled',
    badge: 'bg-rose-50 text-rose-600 border-rose-200',
    dot: 'bg-rose-500',
    pill: 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200',
  },
};

export const CALENDAR_STATUS_FILTER_OPTIONS = [
  { label: 'All Statuses', value: 'all' },
  { label: 'Confirmed', value: 'confirmed' },
  { label: 'Scheduled', value: 'scheduled' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
];

export const CALENDAR_DURATION_OPTIONS = [
  { label: 'All Durations', value: 'all' },
  { label: '15 mins', value: '15' },
  { label: '30 mins', value: '30' },
  { label: '45 mins', value: '45' },
  { label: '60 mins', value: '60' },
];


