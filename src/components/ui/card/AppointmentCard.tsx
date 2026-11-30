'use client';

import { StatusBadge } from '@/components/ui/tables';
import { APPOINTMENT_STATUS_CONFIG } from '@/constants/appointments';
import { cn } from '@/lib/utils';
import type { AppointmentCardProps } from '@/types';
import { Card } from './Card';

export function AppointmentCard({
  patientName,
  patientPhone,
  date,
  time,
  duration,
  status,
  actions,
  className,
  onClick,
}: AppointmentCardProps) {
  const config = APPOINTMENT_STATUS_CONFIG[status];

  return (
    <Card
      hover={!!onClick}
      padding="none"
      onClick={onClick}
      className={cn(
        'group relative overflow-hidden',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* Teal left accent bar on hover */}
      <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#0d9488] to-[#14b8a6] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="p-5 lg:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-sm font-semibold text-slate-900 truncate">{patientName}</h3>
              <StatusBadge
                label={config.label}
                className={config.className}
                dotClass={config.dotClass}
              />
            </div>
            <p className="text-xs text-slate-500">{patientPhone}</p>
          </div>

          <div className="text-right flex items-center gap-3">
            <div>
              <p className="text-xs font-medium text-slate-600">{date}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">
                {time}
                {duration ? ` · ${duration}min` : ''}
              </p>
            </div>
            {actions}
          </div>
        </div>
      </div>
    </Card>
  );
}
