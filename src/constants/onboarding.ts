import type { OnboardingStep, OnboardingPlan } from '@/types/onboarding';
import type { ClinicOnboardingInput } from '@/lib/validations/clinic';

export const DEFAULT_CLINIC_ONBOARDING: ClinicOnboardingInput = {
  name: '',
  email: '',
  phone: '',
  address: '',
  description: '',
};

export const ONBOARDING_STEPS: readonly OnboardingStep[] = [
  { label: 'Voice AI configured', done: true },
  { label: 'Knowledge base ready', done: true },
  { label: 'Calendar connected', done: true },
] as const;

export const ONBOARDING_PLANS: readonly OnboardingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 499,
    features: [
      '500 calls/mo',
      'Basic scheduling',
      'FAQ responses',
      'Email support',
      'Standard analytics',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 1299,
    popular: true,
    features: [
      'Unlimited calls',
      'Full EHR integration',
      'Custom voice',
      'Multi-language',
      'Advanced analytics',
      'Priority support',
      'Custom call flows',
    ],
  },
] as const;
