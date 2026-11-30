import { Moon, Settings, User } from 'lucide-react';

export const DROPDOWN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MODAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MODAL_SIZE_MAP = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
} as const;

export const TOP_NAV_NOTIFICATIONS = [
  {
    title: 'New call completed',
    desc: 'Patient call ended successfully',
    time: '2m ago',
    href: '/dashboard/calls',
  },
  {
    title: 'Appointment booked',
    desc: 'Dr. Smith — 3:00 PM today',
    time: '15m ago',
    href: '/dashboard/appointments',
  },
  {
    title: 'Document uploaded',
    desc: 'New knowledge base article added',
    time: '1h ago',
    href: '/dashboard/knowledge',
  },
] as const;

export const TOP_NAV_PROFILE_ITEMS = [
  { label: 'Profile', icon: User, href: '/dashboard/settings' },
  { label: 'Settings', icon: Settings, href: '/dashboard/settings' },
  { label: 'Appearance', icon: Moon, href: '/dashboard/settings' },
] as const;

export const CARD_PADDING_MAP = {
  none: '',
  sm: 'p-4',
  md: 'p-5 lg:p-6',
  lg: 'p-6 lg:p-8',
} as const;

export const CARD_VARIANT_MAP = {
  default: [
    'bg-white/80 backdrop-blur-sm',
    'border border-[rgba(13,148,136,0.06)]',
    'shadow-[0_1px_3px_rgba(15,23,42,0.03),0_4px_16px_-4px_rgba(15,23,42,0.05)]',
  ].join(' '),
  glass: [
    'bg-white/60 backdrop-blur-xl',
    'border border-[rgba(13,148,136,0.08)]',
    'shadow-[0_4px_30px_rgba(15,23,42,0.04)]',
  ].join(' '),
  elevated: [
    'bg-white/90 backdrop-blur-sm',
    'border border-[rgba(13,148,136,0.1)]',
    'shadow-[0_4px_16px_-4px_rgba(13,148,136,0.12),0_8px_32px_-8px_rgba(15,23,42,0.08)]',
  ].join(' '),
} as const;

export const CARD_HOVER_CLASS =
  'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(13,148,136,0.2)] hover:shadow-[0_4px_16px_-4px_rgba(13,148,136,0.12),0_8px_32px_-8px_rgba(15,23,42,0.08)]';

export const RESULT_CARD_BADGE_VARIANT_MAP = {
  default: 'bg-slate-100 text-slate-600 border-slate-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  error: 'bg-rose-50 text-rose-600 border-rose-200',
  info: 'bg-gradient-to-br from-[rgba(13,148,136,0.1)] to-[rgba(13,148,136,0.05)] text-[#0d9488] border-[rgba(13,148,136,0.15)]',
} as const;
