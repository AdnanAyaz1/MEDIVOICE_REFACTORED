import type { ReactNode, BaseSyntheticEvent } from 'react';
import type { UseFormRegister, FieldErrors } from 'react-hook-form';
import type { ClinicOnboardingInput } from '@/lib/validations/clinic';

export interface OnboardingStep {
  label: string;
  done: boolean;
}

export interface OnboardingPlan {
  id: string;
  name: string;
  price: number;
  popular?: boolean;
  features: string[];
}

export interface OnboardingLayoutProps {
  children: ReactNode;
}

export interface OnboardingCompleteCardProps {
  steps?: readonly OnboardingStep[];
  onDashboardClick?: () => void;
}

export interface OnboardingPlanCardProps {
  plans?: readonly OnboardingPlan[];
  selectedPlan: string;
  onSelectPlan: (planId: string) => void;
  onContinue: () => Promise<void>;
  isLoading: boolean;
}

export interface UseOnboardingPlanReturn {
  selectedPlan: string;
  setSelectedPlan: (planId: string) => void;
  isLoading: boolean;
  handleContinue: () => Promise<void>;
  plans: readonly OnboardingPlan[];
}

export interface UseOnboardingFormReturn {
  register: UseFormRegister<ClinicOnboardingInput>;
  handleSubmit: (e?: BaseSyntheticEvent) => Promise<void>;
  errors: FieldErrors<ClinicOnboardingInput>;
  isSubmitting: boolean;
  reset: () => void;
}

export interface ClinicOnboardingResponse {
  success: boolean;
  message?: string;
  clinic: {
    id: string;
    name: string;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
    description?: string | null;
  };
}
