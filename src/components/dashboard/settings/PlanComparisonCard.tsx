'use client';

import { CheckCircle2 } from 'lucide-react';
import type { PlanComparisonCardProps } from '@/types';

export function PlanComparisonCard({
  plans,
  selectedPlan,
  currentPlanKey,
  onSelectPlan,
  onSwitchPlan,
}: PlanComparisonCardProps) {
  const selectedPlanDetail = plans[selectedPlan];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-slate-900">Available Plans</h3>
      <p className="text-sm text-slate-500">Upgrade or downgrade your plan</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {Object.entries(plans).map(([key, p]) => {
          const Icon = p.icon;
          const isSelected = selectedPlan === key;
          const isCurrent = currentPlanKey === key;

          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectPlan(key)}
              className={`rounded-xl border-2 p-5 text-left transition-all ${
                isSelected
                  ? 'border-[#0d9488] bg-teal-50/50 ring-1 ring-[#0d9488]/20'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              } ${isCurrent ? 'ring-2 ring-[#0d9488]/30' : ''}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-[#0d9488]/10' : 'bg-slate-100'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 ${isSelected ? 'text-[#0d9488]' : 'text-slate-500'}`}
                    />
                  </div>
                  <h4 className="font-bold text-slate-900">{p.name}</h4>
                </div>
                {isCurrent && (
                  <span className="inline-flex items-center rounded-full bg-[#0d9488]/10 px-2 py-0.5 text-xs font-medium text-[#0d9488]">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900">{p.price}</p>
              <ul className="mt-3 space-y-1.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
                    <CheckCircle2 className="w-3 h-3 text-[#0d9488] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      {selectedPlan && selectedPlan !== currentPlanKey && selectedPlanDetail && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onSwitchPlan}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_2px_8px_-2px_rgba(13,148,136,0.4)] hover:bg-[#0f766e] transition-colors"
          >
            Switch to {selectedPlanDetail.name}
          </button>
        </div>
      )}
    </div>
  );
}
