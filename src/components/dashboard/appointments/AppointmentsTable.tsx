'use client';

import { Calendar } from 'lucide-react';
import { APPOINTMENTS_TABLE_COLUMNS, APPOINTMENT_STATUS_CONFIG } from '@/constants';
import { formatDate, formatDurationMinutes, formatTime } from '@/lib/utils';
import type { AppointmentsTableProps } from '@/types';
import { StatusBadge } from '@/components/ui/tables/StatusBadge';
import { TableBody } from '@/components/ui/tables/TableBody';
import { TableCell } from '@/components/ui/tables/TableCell';
import { TableContainer } from '@/components/ui/tables/TableContainer';
import { TableHead } from '@/components/ui/tables/TableHead';
import { TableRowActions } from '@/components/ui/tables/TableRowActions';

export function AppointmentsTable({
  appointments,
  onSort,
  isLoading = false,
  onView,
  onCancel,
}: AppointmentsTableProps) {
  return (
    <TableContainer>
      <TableHead
        columns={APPOINTMENTS_TABLE_COLUMNS}
        onSort={onSort}
      />

      <TableBody
        items={appointments}
        colSpan={APPOINTMENTS_TABLE_COLUMNS.length}
        isLoading={isLoading}
        emptyMessage="No appointments yet."
        emptyIcon={<Calendar className="w-6 h-6 text-slate-300" />}
        getKey={(apt) => apt.id}
        renderRow={(apt) => {
          const statusConfig =
            APPOINTMENT_STATUS_CONFIG[apt.status] ?? APPOINTMENT_STATUS_CONFIG.scheduled;

          return (
            <>
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(13,148,136,0.06)] flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4 text-[#0d9488]" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 text-sm">
                      {apt.patientName}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {apt.patientPhone}
                    </p>
                  </div>
                </div>
              </TableCell>

              <TableCell>
                <p className="text-xs text-slate-500 line-clamp-2 max-w-md">
                  {apt.reason || 'General consultation'}
                </p>
              </TableCell>

              <TableCell>
                <div>
                  <p className="text-xs font-medium text-slate-700">
                    {formatDate(apt.date)}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {formatTime(apt.date)}
                  </p>
                </div>
              </TableCell>

              <TableCell>
                <span className="text-xs font-medium text-slate-700">
                  {formatDurationMinutes(apt.duration, true)}
                </span>
              </TableCell>

              <TableCell>
                <StatusBadge
                  label={statusConfig.label}
                  className={statusConfig.className}
                  dotClass={statusConfig.dotClass}
                />
              </TableCell>

              <TableCell align="right">
                <TableRowActions
                  onView={() => onView(apt)}
                  onDelete={apt.status !== 'cancelled' ? () => onCancel(apt) : undefined}
                />
              </TableCell>
            </>
          );
        }}
      />
    </TableContainer>
  );
}
