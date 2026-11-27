'use client';

import { PROCESSING_STEP_LABELS } from '@/constants';
import { formatTime } from '@/lib/utils';
import type { ProcessingTimelineProps } from '@/types';

export function ProcessingTimeline({ steps }: ProcessingTimelineProps) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="space-y-2">
      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
        Processing Pipeline
      </h4>
      <div className="bg-slate-50/80 border border-[rgba(13,148,136,0.06)] rounded-xl p-4">
        {steps.map((step, i) => (
          <div key={step.id} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <div
                className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                  step.status === 'completed'
                    ? 'bg-emerald-400'
                    : step.status === 'running'
                    ? 'bg-blue-400 animate-pulse'
                    : step.status === 'failed'
                    ? 'bg-rose-400'
                    : 'bg-slate-300'
                }`}
              />
              {i < steps.length - 1 && (
                <div
                  className={`w-0.5 h-6 ${
                    step.status === 'completed' ? 'bg-emerald-200' : 'bg-slate-200'
                  }`}
                />
              )}
            </div>
            <div className="flex-1 min-w-0 pb-2">
              <p className="text-xs font-medium text-slate-700">
                {PROCESSING_STEP_LABELS[step.step] || step.step}
              </p>
              {step.error && (
                <p className="text-[10px] text-rose-500 mt-0.5">{step.error}</p>
              )}
              {step.completedAt && (
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {formatTime(step.completedAt)}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
