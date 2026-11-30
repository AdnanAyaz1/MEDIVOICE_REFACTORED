'use client';

import {
  TableBody,
  TableCell,
  TableContainer,
  TableDateCell,
  TableHead,
  TableIdentityCell,
  TableRowActions,
} from '@/components/ui/tables';
import { PATIENTS_TABLE_COLUMNS } from '@/constants';
import { formatDate } from '@/lib/utils';
import type { PatientsTableProps } from '@/types';
import { Users } from 'lucide-react';

export function PatientsTable({
  patients,
  isLoading = false,
  onView,
  onDelete,
}: PatientsTableProps) {
  return (
    <TableContainer>
      <TableHead columns={PATIENTS_TABLE_COLUMNS} />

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
              <TableIdentityCell
                icon={<Users className="w-4 h-4 text-[#0d9488]" />}
                title={patient.name}
                subtitle={patient.patientId}
                subtitleClassName="font-mono"
              />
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
              <TableDateCell date={patient.createdAt} />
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
