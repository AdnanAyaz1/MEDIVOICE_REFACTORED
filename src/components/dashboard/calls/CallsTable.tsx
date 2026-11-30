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
import { CALLS_TABLE_COLUMNS, CALL_OUTCOME_CONFIG } from '@/constants';
import { formatDuration } from '@/lib/utils';
import type { CallsTableProps } from '@/types';
import { Phone } from 'lucide-react';

export function CallsTable({
  calls,
  isLoading = false,
  onView,
  onDelete,
}: CallsTableProps) {
  return (
    <TableContainer>
      <TableHead columns={CALLS_TABLE_COLUMNS} />

      <TableBody
        items={calls}
        colSpan={CALLS_TABLE_COLUMNS.length}
        isLoading={isLoading}
        emptyMessage="No calls yet."
        emptyIcon={<Phone className="w-6 h-6 text-slate-300" />}
        getKey={(call) => call.id}
        renderRow={(call) => {
          const outcomeConfig =
            CALL_OUTCOME_CONFIG[call.outcome] ?? CALL_OUTCOME_CONFIG.completed;

          return (
            <>
              <TableCell>
                <TableIdentityCell
                  icon={<Phone className="w-4 h-4 text-[#0d9488]" />}
                  title={call.patientName || 'Unknown Patient'}
                  subtitle={call.patientPhone}
                />
              </TableCell>

              <TableCell>
                <p className="text-xs text-slate-500 line-clamp-2 max-w-md">
                  {call.summary || 'No summary available.'}
                </p>
              </TableCell>

              <TableCell>
                <StatusBadge
                  label={outcomeConfig.label}
                  className={outcomeConfig.className}
                  dotClass={outcomeConfig.dotClass}
                />
              </TableCell>

              <TableCell>
                <span className="text-xs font-medium text-slate-700">
                  {formatDuration(call.duration)}
                </span>
              </TableCell>

              <TableCell>
                <TableDateCell date={call.createdAt} showTime />
              </TableCell>

              <TableCell align="right">
                <TableRowActions
                  onView={onView ? () => onView(call) : undefined}
                  onDelete={onDelete ? () => onDelete(call) : undefined}
                />
              </TableCell>
            </>
          );
        }}
      />
    </TableContainer>
  );
}
