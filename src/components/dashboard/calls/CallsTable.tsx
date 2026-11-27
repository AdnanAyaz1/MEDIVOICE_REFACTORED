'use client';

import { Phone } from 'lucide-react';
import { CALLS_TABLE_COLUMNS, CALL_OUTCOME_CONFIG } from '@/constants';
import { formatDate, formatDuration, formatTime } from '@/lib/utils';
import type { CallsTableProps } from '@/types';
import { StatusBadge } from '@/components/ui/tables/StatusBadge';
import { TableBody } from '@/components/ui/tables/TableBody';
import { TableCell } from '@/components/ui/tables/TableCell';
import { TableContainer } from '@/components/ui/tables/TableContainer';
import { TableHead } from '@/components/ui/tables/TableHead';
import { TableRowActions } from '@/components/ui/tables/TableRowActions';

export function CallsTable({
  calls,
  onSort,
  isLoading = false,
  onView,
  onDelete,
}: CallsTableProps) {
  return (
    <TableContainer>
      <TableHead
        columns={CALLS_TABLE_COLUMNS}
        onSort={onSort}
      />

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
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(13,148,136,0.06)] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-[#0d9488]" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 text-sm">
                      {call.patientName || 'Unknown Patient'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {call.patientPhone}
                    </p>
                  </div>
                </div>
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
                <div>
                  <p className="text-xs font-medium text-slate-700">
                    {formatDate(call.createdAt)}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {formatTime(call.createdAt)}
                  </p>
                </div>
              </TableCell>

              <TableCell align="right">
                <TableRowActions
                  onView={() => onView(call)}
                  onDelete={() => onDelete(call)}
                />
              </TableCell>
            </>
          );
        }}
      />
    </TableContainer>
  );
}
