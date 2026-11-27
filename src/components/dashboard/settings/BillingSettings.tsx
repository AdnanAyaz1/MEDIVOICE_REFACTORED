'use client';

import { useState } from 'react';
import { toast } from 'react-hot-toast';
import { CurrentPlanCard } from './CurrentPlanCard';
import { PlanComparisonCard } from './PlanComparisonCard';
import { PLAN_DETAILS, MOCK_BILLING } from '@/constants';

export function BillingSettings() {
  const [selectedPlan, setSelectedPlan] = useState('growth');
  const [sub, setSub] = useState(MOCK_BILLING.sub);

  const plan = PLAN_DETAILS.growth;

  const handleSwitchPlan = () => {
    setSub((prev) => ({ ...prev, plan: selectedPlan }));
    toast.success(`Switched to the ${PLAN_DETAILS[selectedPlan]?.name || selectedPlan} plan.`);
  };

  return (
    <div className="space-y-6">
      <CurrentPlanCard
        sub={sub}
        plan={plan}
        trialDaysLeft={MOCK_BILLING.trialDaysLeft}
      />

      <PlanComparisonCard
        plans={PLAN_DETAILS}
        selectedPlan={selectedPlan}
        currentPlanKey={sub?.plan}
        onSelectPlan={setSelectedPlan}
        onSwitchPlan={handleSwitchPlan}
      />
    </div>
  );
}
