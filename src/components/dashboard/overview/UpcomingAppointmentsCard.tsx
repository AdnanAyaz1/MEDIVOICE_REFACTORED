'use client';

import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { APPOINTMENT_STATUS_CONFIG } from '@/constants';
import { formatDate, formatTime } from '@/lib/utils';
import type { UpcomingAppointmentsCardProps } from '@/types';
import { StatusBadge } from '@/components/ui/tables/StatusBadge';

export function UpcomingAppointmentsCard({ appointments }: UpcomingAppointmentsCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/60 shadow-[0_1px_3px_-1px_rgba(0,0,0,0.03)] p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-900">Upcoming Appointments</h3>
        <Link
          href="/dashboard/appointments"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#0d9488] hover:text-[#0f766e]"
        >
          <span>View all</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {appointments.length === 0 ? (
        <p className="text-xs text-slate-400 py-8 text-center">No upcoming appointments.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {appointments.map((apt) => {
            const statusConfig =
              APPOINTMENT_STATUS_CONFIG[apt.status] ?? APPOINTMENT_STATUS_CONFIG.scheduled;

            return (
              <div key={apt.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(13,148,136,0.06)] flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4 text-[#0d9488]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {apt.patientName}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {formatDate(apt.date)} • {formatTime(apt.date)}
                    </p>
                  </div>
                </div>
                <StatusBadge
                  label={statusConfig.label}
                  className={statusConfig.className}
                  dotClass={statusConfig.dotClass}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
