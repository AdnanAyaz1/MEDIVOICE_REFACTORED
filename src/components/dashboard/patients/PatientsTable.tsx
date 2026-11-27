'use client';

import { Users } from 'lucide-react';
import { PATIENTS_TABLE_COLUMNS } from '@/constants';
import { formatDate } from '@/lib/utils';
import type { PatientsTableProps } from '@/types';
import { TableBody } from '@/components/ui/tables/TableBody';
import { TableCell } from '@/components/ui/tables/TableCell';
import { TableContainer } from '@/components/ui/tables/TableContainer';
import { TableHead } from '@/components/ui/tables/TableHead';
import { TableRowActions } from '@/components/ui/tables/TableRowActions';

export function PatientsTable({
  patients,
  onSort,
  isLoading = false,
  onView,
  onDelete,
}: PatientsTableProps) {
  return (
    <TableContainer>
      <TableHead
        columns={PATIENTS_TABLE_COLUMNS}
        onSort={onSort}
      />

      <TableBody
        items={patients}
        colSpan={PATIENTS_TABLE_COLUMNS.length}
        isLoading={isLoading}
        emptyMessage="No patients yet."
        emptyIcon={<Users className="w-6 h-6 text-slate-300" />}
        getKey={(patient) => patient.id}
        renderRow={(patient) => (
          <>
            <TableCell>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[rgba(13,148,136,0.06)] flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-[#0d9488]" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">{patient.name}</p>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                    {patient.patientId}
                  </p>
                </div>
              </div>
            </TableCell>

            <TableCell>
              <div>
                <p className="text-xs font-medium text-slate-700">{patient.phone}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {patient.email || 'No email'}
                </p>
              </div>
            </TableCell>

            <TableCell>
              <span className="text-xs font-medium text-slate-700">
                {patient.dateOfBirth ? formatDate(patient.dateOfBirth) : '—'}
              </span>
            </TableCell>

            <TableCell>
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <span>{patient._count?.appointments ?? 0} appts</span>
                <span className="text-slate-300">•</span>
                <span>{patient._count?.calls ?? 0} calls</span>
              </div>
            </TableCell>

            <TableCell>
              <span className="text-xs font-medium text-slate-700">
                {formatDate(patient.createdAt)}
              </span>
            </TableCell>

            <TableCell align="right">
              <TableRowActions
                onView={() => onView(patient)}
                onDelete={() => onDelete(patient)}
              />
            </TableCell>
          </>
        )}
      />
    </TableContainer>
  );
}
