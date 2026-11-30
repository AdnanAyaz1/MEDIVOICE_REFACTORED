'use client';

import {
  StatusBadge,
  TableBody,
  TableCell,
  TableContainer,
  TableDateCell,
  TableHead,
  TableIdentityCell,
  TableRowActions,
} from '@/components/ui/tables';
import { APPOINTMENTS_TABLE_COLUMNS, APPOINTMENT_STATUS_CONFIG } from '@/constants';
import { formatDurationMinutes } from '@/lib/utils';
import type { AppointmentsTableProps } from '@/types';
import { Calendar } from 'lucide-react';

export function AppointmentsTable({
  appointments,
  isLoading = false,
  onView,
  onCancel,
}: AppointmentsTableProps) {
  return (
    <TableContainer>
      <TableHead columns={APPOINTMENTS_TABLE_COLUMNS} />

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
                <TableIdentityCell
                  icon={<Calendar className="w-4 h-4 text-[#0d9488]" />}
                  title={apt.patientName}
                  subtitle={apt.patientPhone}
                />
              </TableCell>

              <TableCell>
                <p className="text-xs text-slate-500 line-clamp-2 max-w-md">
                  {apt.reason || 'General consultation'}
                </p>
              </TableCell>

              <TableCell>
                <TableDateCell date={apt.date} showTime />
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
