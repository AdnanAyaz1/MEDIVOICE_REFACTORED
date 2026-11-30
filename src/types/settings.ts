import type { LucideIcon } from 'lucide-react';
import type { UseFormRegister, FieldErrors, Control } from 'react-hook-form';
import type { ClinicSettingsInput } from '@/lib/validations/settings';

export type SettingsTabId = 'general' | 'billing';

export interface SettingsTab {
  id: SettingsTabId;
  label: string;
  icon: LucideIcon;
}

export interface TimezoneOption {
  label: string;
  value: string;
}

export interface TeamRole {
  role: string;
  count: number;
  desc: string;
}

export interface ClinicSettingsForm {
  name: string;
  phone?: string;
  email?: string;
  address?: string;
  description?: string;
}

export interface ClinicApiResponse {
  success: boolean;
  clinic?: Partial<ClinicSettingsForm> | null;
}

export interface ClinicUpdateResponse {
  success: boolean;
  message?: string;
}

export interface SubscriptionData {
  subscriptionStatus: string;
  trialEndsAt: string | null;
  plan: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  hasPaymentMethod: boolean;
}

export interface PlanDetail {
  name: string;
  price: string;
  features: string[];
  icon: LucideIcon;
}

export interface ClinicProfileSectionProps {
  register: UseFormRegister<ClinicSettingsInput>;
  errors: FieldErrors<ClinicSettingsInput>;
}

export interface AiAgentSettingsInput {
  greetingMessage?: string;
  escalationRules?: string;
}

export interface AiAgentSectionProps {
  register: UseFormRegister<AiAgentSettingsInput>;
  errors: FieldErrors<AiAgentSettingsInput>;
}

export interface TeamRolesSectionProps {
  roles: TeamRole[];
}

export interface CurrentPlanCardProps {
  sub: SubscriptionData | null;
  plan: PlanDetail | null;
  trialDaysLeft: number;
}

export interface PlanComparisonCardProps {
  plans: Record<string, PlanDetail>;
  selectedPlan: string;
  currentPlanKey?: string | null;
  onSelectPlan: (key: string) => void;
  onSwitchPlan: () => void;
}

export interface UseGeneralSettingsReturn {
  register: UseFormRegister<ClinicSettingsInput>;
  control: Control<ClinicSettingsInput>;
  errors: FieldErrors<ClinicSettingsInput>;
  handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  loading: boolean;
  saving: boolean;
  saved: boolean;
  error: string | null;
  reset: (values?: ClinicSettingsInput) => void;
  timezone: string;
  setTimezone: (val: string) => void;
}


export interface UseBillingSettingsReturn {
  sub: SubscriptionData | null;
  loading: boolean;
  selectedPlan: string;
  setSelectedPlan: (key: string) => void;
  plan: PlanDetail | null;
  trialDaysLeft: number;
  handleSwitchPlan: () => void;
  fetchSubscription: () => Promise<void>;
}

export interface SettingsTabsNavProps {
  activeTab: SettingsTabId;
  onTabChange: (tab: SettingsTabId) => void;
}
