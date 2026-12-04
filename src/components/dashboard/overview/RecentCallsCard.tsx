'use client';

import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { CALL_OUTCOME_CONFIG } from '@/constants';
import { formatDate, formatDuration } from '@/lib/utils';
import type { RecentCallsCardProps } from '@/types';
import { StatusBadge } from '@/components/ui/tables/StatusBadge';

export function RecentCallsCard({ calls }: RecentCallsCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-900">Recent Calls</h3>
        <Link
          href="/dashboard/calls"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#0d9488] hover:text-[#0f766e]"
        >
          <span>View all</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {calls.length === 0 ? (
        <p className="text-xs text-slate-400 py-8 text-center">No calls recorded yet.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {calls.map((call) => {
            const outcomeConfig =
              CALL_OUTCOME_CONFIG[call.outcome] ?? CALL_OUTCOME_CONFIG.completed;

            return (
              <div key={call.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(13,148,136,0.06)] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-[#0d9488]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {call.patientName || call.patientPhone}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {formatDate(call.createdAt)} • {formatDuration(call.duration)}
                    </p>
                  </div>
                </div>
                <StatusBadge
                  label={outcomeConfig.label}
                  className={outcomeConfig.className}
                  dotClass={outcomeConfig.dotClass}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
