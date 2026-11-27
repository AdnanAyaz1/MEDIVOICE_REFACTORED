import type { Variants } from 'framer-motion';
import type { Appearance } from '@stripe/stripe-js';
import type { BillingPlan, BillingIntervalOption, SubscriptionPlan } from '@/types';

// ── Single Source of Truth Constants ──────────────────────────────
export const SUBSCRIPTION_PLANS = ['BASIC', 'PRO'] as const;

export const BILLING_INTERVALS = ['MONTHLY', 'QUARTERLY', 'YEARLY'] as const;

export const ACTIVE_SUBSCRIPTION_STATUSES = ['active', 'trialing', 'past_due'] as const;

export const SUBSCRIPTION_STATUS = {
  TRIALING: 'trialing',
  ACTIVE: 'active',
  PAST_DUE: 'past_due',
  CANCELED: 'canceled',
  UNPAID: 'unpaid',
  INCOMPLETE: 'incomplete',
  INCOMPLETE_EXPIRED: 'incomplete_expired',
  PAUSED: 'paused',
} as const;

export const CHECKOUT_SESSION_STATUS = {
  COMPLETE: 'complete',
  OPEN: 'open',
  EXPIRED: 'expired',
} as const;

export const SECONDS_PER_MINUTE = 60;
export const SECONDS_PER_HOUR = 3600;
export const SECONDS_PER_DAY = 86400;
export const MS_PER_MINUTE = 60000;
export const MS_PER_HOUR = 3600000;
export const MS_PER_DAY = 86400000;

export const STRIPE_CHECKOUT_MIN_TRIAL_DAYS = 2;

export type SubscriptionStatusValue =
  (typeof SUBSCRIPTION_STATUS)[keyof typeof SUBSCRIPTION_STATUS];

export interface PlanTrialConfig {
  days?: number;
  minutes?: number;
}

type LocalPlan = (typeof SUBSCRIPTION_PLANS)[number];
type LocalInterval = (typeof BILLING_INTERVALS)[number];

export const BASIC_PLAN_FREE_TRIALS: Record<LocalInterval, PlanTrialConfig | null> = {
  MONTHLY: { days: 7 },
  QUARTERLY: { days: 14 },
  YEARLY: { days: 30 },
};

export const PRO_PLAN_FREE_TRIALS: Record<LocalInterval, PlanTrialConfig | null> = {
  MONTHLY: null,
  QUARTERLY: null,
  YEARLY: null,
};

export const PLAN_FREE_TRIALS: Record<
  LocalPlan,
  Record<LocalInterval, PlanTrialConfig | null>
> = {
  BASIC: BASIC_PLAN_FREE_TRIALS,
  PRO: PRO_PLAN_FREE_TRIALS,
};

export function resolveTrialConfiguration(plan: LocalPlan, interval: LocalInterval) {
  const trial = plan === 'BASIC' ? BASIC_PLAN_FREE_TRIALS[interval] : PRO_PLAN_FREE_TRIALS[interval];
  if (!trial) return null;

  if (trial.minutes) {
    return {
      type: 'minutes' as const,
      minutes: trial.minutes,
      trialEnd: Math.floor(Date.now() / 1000) + trial.minutes * SECONDS_PER_MINUTE,
    };
  }

  if (trial.days) {
    return {
      type: 'days' as const,
      days: trial.days,
    };
  }

  return null;
}

/**
 * Resolves trial duration formatted string (e.g. "7-day", "14-day", "30-day", "5-minute")
 */
export function getPlanTrialDurationText(plan: LocalPlan, interval: LocalInterval): string | null {
  const trial = plan === 'BASIC' ? BASIC_PLAN_FREE_TRIALS[interval] : PRO_PLAN_FREE_TRIALS[interval];
  if (!trial) return null;
  if (trial.days) return `${trial.days}-day`;
  if (trial.minutes) return `${trial.minutes}-minute`;
  return null;
}

/**
 * Resolves dynamic CTA button text for the plan & interval combination
 */
export function getPlanCtaText(plan: LocalPlan, interval: LocalInterval): string {
  if (plan === 'PRO') {
    return 'Upgrade to Pro';
  }
  const trialDuration = getPlanTrialDurationText(plan, interval);
  if (trialDuration) {
    const capitalized = trialDuration.charAt(0).toUpperCase() + trialDuration.slice(1);
    return `Start ${capitalized} Free Trial`;
  }
  return 'Get Started with Basic';
}

export const CHECKOUT_SUCCESS_URL = '/dashboard/billing/success?session_id={CHECKOUT_SESSION_ID}';
export const CHECKOUT_CANCEL_URL = '/dashboard/billing';

export const BILLING_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const BILLING_PAGE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: BILLING_EASE },
  },
};

export const BILLING_INTERVAL_OPTIONS: BillingIntervalOption[] = [
  {
    id: 'MONTHLY',
    label: 'Monthly',
    shortLabel: 'Monthly',
  },
  {
    id: 'QUARTERLY',
    label: 'Quarterly',
    badge: 'Save 15%',
    shortLabel: 'Quarterly (-15%)',
    discountNotice: 'Billed every 3 months with 15% discount',
  },
  {
    id: 'YEARLY',
    label: 'Yearly',
    badge: 'Save 20%',
    shortLabel: 'Yearly (-20%)',
    discountNotice: 'Billed annually with 20% discount (2 months free)',
  },
];

export const BILLING_PLANS: Record<SubscriptionPlan, BillingPlan> = {
  BASIC: {
    id: 'BASIC',
    name: 'Basic',
    tagline: 'Essential AI receptionist for solo & small practice clinics',
    description:
      'Automate 24/7 patient call reception, appointment scheduling, and FAQ answering effortlessly.',
    popular: false,
    pricing: {
      MONTHLY: {
        pricePerMonth: 19,
        totalBilled: 19,
        periodText: 'billed monthly',
      },
      QUARTERLY: {
        pricePerMonth: 16,
        totalBilled: 49,
        savingsPercent: 16,
        periodText: 'billed quarterly ($49 every 3 mos)',
      },
      YEARLY: {
        pricePerMonth: 12,
        totalBilled: 149,
        savingsPercent: 35,
        periodText: 'billed annually ($149 / year)',
      },
    },
    features: [
      '500 AI voice call minutes included / month',
      '24/7 patient appointment booking & rescheduling',
      'Google Calendar & standard calendar auto-sync',
      'Clinic FAQ document knowledge base (RAG)',
      'Human-grade conversational voice & tone',
      'HIPAA-compliant encrypted call logs & storage',
      'Instant patient SMS confirmation & reminders',
      'Standard email support (24-hour turnaround)',
    ],
    ctaText: 'Start Free Trial',
  },
  PRO: {
    id: 'PRO',
    name: 'Pro',
    tagline: 'Comprehensive voice intelligence for high-volume clinics',
    description:
      'Empower busy medical practices with unlimited lines, EHR sync, voice cloning, and live emergency triage.',
    popular: true,
    pricing: {
      MONTHLY: {
        pricePerMonth: 50,
        totalBilled: 50,
        periodText: 'billed monthly',
      },
      QUARTERLY: {
        pricePerMonth: 67,
        totalBilled: 200,
        periodText: 'billed quarterly ($200 every 3 mos)',
      },
      YEARLY: {
        pricePerMonth: 50,
        totalBilled: 600,
        periodText: 'billed annually ($600 / year)',
      },
    },
    features: [
      'Everything included in Basic, plus:',
      '2,500 AI voice call minutes included / month',
      'Unlimited concurrent phone lines (zero busy signals)',
      'Direct EHR/EMR Integration (Epic, Cerner, AthenaHealth)',
      'Custom clinic voice cloning & pronunciation training',
      'Urgent medical triage detection & live staff transfer',
      'Patient sentiment & front-desk performance analytics',
      'Dedicated healthcare account manager & 1h SLA',
    ],
    ctaText: 'Upgrade to Pro',
  },
};

export const BILLING_FAQS = [
  {
    question: 'Can I switch between monthly, quarterly, and yearly billing?',
    answer:
      'Yes, you can change your payment schedule or upgrade anytime directly from this dashboard. Any unused portion of your existing billing cycle will be automatically prorated.',
  },
  {
    question: 'How does the free trial work?',
    answer:
      'Basic plans include a risk-free trial (7 days for monthly, 14 days for quarterly, and 30 days for yearly) with zero charges upfront. Pro plans feature immediate activation. You can cancel anytime directly from the dashboard.',
  },
  {
    question: 'What happens if we exceed the monthly call minutes?',
    answer:
      'Your phone lines will never disconnect. Additional minutes are billed at an affordable overage rate of $0.15/min on Basic and $0.10/min on Pro, and you can monitor usage in real-time.',
  },
  {
    question: 'Is MediVoice fully HIPAA compliant?',
    answer:
      'Yes. MediVoice is engineered specifically for healthcare. All voice streams, audio recordings, and patient data are encrypted with AES-256 both in transit and at rest, and we execute formal BAAs (Business Associate Agreements).',
  },
  {
    question: 'Can I cancel my subscription at any time?',
    answer:
      'Yes, you can cancel your subscription at any time with one click. Your access will remain active until the end of your prepaid billing period without any penalties or cancellation fees.',
  },
];

/**
 * Standard Stripe Elements Appearance theme matching MediVoice design tokens.
 */
export const STRIPE_ELEMENTS_APPEARANCE: Appearance = {
  theme: 'flat',
  variables: {
    colorPrimary: '#0d9488',
    colorText: '#0f172a',
    colorDanger: '#ef4444',
    colorSuccess: '#10b981',
    colorWarning: '#f59e0b',

    // Text variations
    colorTextSecondary: '#64748b',
    colorTextPlaceholder: '#94a3b8',

    // Typography
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSizeBase: '14px',
    fontSizeSm: '14px',
    fontSizeXs: '11px',
    fontWeightNormal: '400',
    fontWeightMedium: '500',
    fontWeightBold: '600',
    fontLineHeight: '1.5',

    // Spacing
    spacingUnit: '4px',
    gridRowSpacing: '16px',
    gridColumnSpacing: '16px',
    tabSpacing: '10px',
    accordionItemSpacing: '12px',

    // Form labels
    labelColorText: '#334155',
    labelFontSize: '13px',
    labelFontWeight: '500',
    labelSpacing: '6px',

    // Icons
    iconColor: '#64748b',
    iconHoverColor: '#0d9488',
    iconCardErrorColor: '#ef4444',
  },
};
