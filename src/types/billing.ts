import type {
  SUBSCRIPTION_PLANS,
  BILLING_INTERVALS,
  ACTIVE_SUBSCRIPTION_STATUSES,
} from '@/constants/billing';

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: string;
  url: string | null;
}

export interface PaymentMethod {
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
}

export interface ClinicSubscription {
  id: string;
  plan: SubscriptionPlan;
  interval: BillingInterval;
  status: string;
  trialStart: string | null;
  trialEnd: string | null;
  currentPeriodStart: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  canceledAt?: string | null;
  endedAt?: string | null;
}

export interface BillingSubscriptionData {
  subscriptionStatus: string;
  trialEndsAt: string | null;
  plan: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  hasPaymentMethod: boolean;
  paymentMethod?: PaymentMethod | null;
}

// ── Single Source of Truth Billing Types ─────────────────────────
export type SubscriptionPlan = (typeof SUBSCRIPTION_PLANS)[number];

export type BillingInterval = (typeof BILLING_INTERVALS)[number];

export type ActiveSubscriptionStatus = (typeof ACTIVE_SUBSCRIPTION_STATUSES)[number];

// Alias for backwards compatibility / UI convenience
export type PlanId = SubscriptionPlan;

export interface CreateCheckoutInput {
  clinicId: string;
  plan: SubscriptionPlan;
  interval: BillingInterval;
}

export interface PlanPricing {
  pricePerMonth: number;
  totalBilled: number;
  savingsPercent?: number;
  periodText: string;
}

export interface BillingPlan {
  id: SubscriptionPlan;
  name: string;
  tagline: string;
  description: string;
  popular?: boolean;
  pricing: Record<BillingInterval, PlanPricing>;
  features: string[];
  ctaText: string;
}

export interface BillingIntervalOption {
  id: BillingInterval;
  label: string;
  badge?: string;
  discountNotice?: string;
  shortLabel?: string;
}

export interface BillingIntervalToggleProps {
  selectedInterval: BillingInterval;
  onChange: (interval: BillingInterval) => void;
  className?: string;
}

export interface PricingCardProps {
  plan: BillingPlan;
  interval: BillingInterval;
  isCurrentPlan?: boolean;
  isTrial?: boolean;
  trialDaysRemaining?: number | null;
  trialRemainingText?: string | null;
  loading?: boolean;
  onSelectPlan: (planId: BillingPlan['id']) => void;
}

export interface CurrentSubscriptionBannerProps {
  subscription: ClinicSubscription | null;
  loading?: boolean;
  onManagePayment?: () => void;
  portalLoading?: boolean;
  onTrialExpired?: () => void;
}

export interface CheckoutContainerProps {
  plan: SubscriptionPlan;
  interval: BillingInterval;
  onCancel?: () => void;
}

export interface CheckoutFormProps {
  plan: SubscriptionPlan;
  interval: BillingInterval;
  onCancel?: () => void;
}

export interface CheckoutErrorStateProps {
  error?: string | null;
  onRetry?: () => void;
  onCancel?: () => void;
}

export interface ManageSubscriptionModalProps {
  open: boolean;
  onClose: () => void;
  subscription: ClinicSubscription;
  onSubscriptionUpdated: () => void;
}

export interface UseManageSubscriptionOptions {
  subscription: ClinicSubscription;
  onSubscriptionUpdated: () => void;
  onClose: () => void;
}

export interface UseSubscriptionCountdownOptions {
  subscription: ClinicSubscription | null;
  onTrialExpired?: () => void;
}

export interface CheckoutReturnSession {
  id: string;
  status: string | null;
  paymentStatus: string;
  customerEmail?: string;
  plan?: SubscriptionPlan;
  interval?: BillingInterval;
}

export interface ReturnStatusErrorStateProps {
  error?: string | null;
  onReturn?: () => void;
}
