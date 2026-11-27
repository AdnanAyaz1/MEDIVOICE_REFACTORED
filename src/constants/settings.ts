import { Settings, CreditCard, Zap, Crown } from 'lucide-react';
import type { Variants } from 'framer-motion';
import type { SettingsTab, TimezoneOption, TeamRole, PlanDetail } from '@/types';
import type { ClinicSettingsInput } from '@/lib/validations/settings';

export const DEFAULT_CLINIC_SETTINGS: ClinicSettingsInput = {
  name: '',
  phone: '',
  email: '',
  address: '',
  description: '',
};

export const SETTINGS_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SETTINGS_PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: SETTINGS_EASE },
  },
};

export const SETTINGS_TABS: SettingsTab[] = [
  { id: 'general', label: 'General', icon: Settings },
  { id: 'billing', label: 'Billing', icon: CreditCard },
];

export const TIMEZONE_OPTIONS: TimezoneOption[] = [
  { label: 'Eastern Time (ET)', value: 'America/New_York' },
  { label: 'Central Time (CT)', value: 'America/Chicago' },
  { label: 'Mountain Time (MT)', value: 'America/Denver' },
  { label: 'Pacific Time (PT)', value: 'America/Los_Angeles' },
  { label: 'Pakistan Standard Time (PKT)', value: 'Asia/Karachi' },
];

export const TEAM_ROLES: TeamRole[] = [
  { role: 'Owner', count: 1, desc: 'Full access to everything' },
  { role: 'Admin', count: 1, desc: 'Manage settings and staff' },
  { role: 'Staff', count: 3, desc: 'View calls and patients' },
];

export const DEFAULT_TRIAL_DAYS = 14;

export const PLAN_DETAILS: Record<string, PlanDetail> = {
  starter: {
    name: 'Starter',
    price: '$499/mo',
    features: ['500 calls/month', 'Basic scheduling', 'FAQ automation', 'Email support'],
    icon: Zap,
  },
  professional: {
    name: 'Professional',
    price: '$1,299/mo',
    features: [
      'Unlimited calls',
      'Full EHR integration',
      'Custom voice profiles',
      'Priority support',
    ],
    icon: Crown,
  },
};
