'use client';

import { Modal } from '@/components/ui/modal/Modal';
import { PatientInfoCard } from './PatientInfoCard';
import { formatDate } from '@/lib/utils';
import type { PatientDetailsModalProps } from '@/types';

export function PatientDetailsModal({
  patient,
  open,
  onClose,
}: PatientDetailsModalProps) {
  if (!patient) return null;

  return (
    <Modal open={open} onClose={onClose} title="Patient Details" size="lg">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">{patient.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5 font-mono">{patient.patientId}</p>
          </div>
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <PatientInfoCard label="Phone" value={patient.phone} />
          <PatientInfoCard label="Email" value={patient.email || 'Not provided'} />
          <PatientInfoCard
            label="Date of Birth"
            value={patient.dateOfBirth ? formatDate(patient.dateOfBirth) : 'Not provided'}
          />
          <PatientInfoCard label="Address" value={patient.address || 'Not provided'} />
        </div>

        {/* Activity counts */}
        <div className="grid grid-cols-2 gap-3">
          <div className="px-4 py-3 rounded-xl bg-teal-50/80 border border-[rgba(13,148,136,0.1)]">
            <p className="text-[10px] font-semibold text-teal-600 uppercase tracking-wider">
              Total Calls
            </p>
            <p className="text-lg font-bold text-teal-700 mt-0.5">
              {patient._count?.calls ?? 0}
            </p>
          </div>
          <div className="px-4 py-3 rounded-xl bg-teal-50/80 border border-[rgba(13,148,136,0.1)]">
            <p className="text-[10px] font-semibold text-teal-600 uppercase tracking-wider">
              Total Appointments
            </p>
            <p className="text-lg font-bold text-teal-700 mt-0.5">
              {patient._count?.appointments ?? 0}
            </p>
          </div>
        </div>

        {/* Insurance */}
        {patient.insuranceInfo && Object.keys(patient.insuranceInfo).length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Insurance
            </h4>
            <div className="bg-slate-50/80 border border-[rgba(13,148,136,0.06)] rounded-xl p-4">
              <pre className="text-xs text-slate-600 whitespace-pre-wrap font-mono">
                {JSON.stringify(patient.insuranceInfo, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {/* Medical Notes */}
        {patient.medicalNotes && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Medical Notes
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50/80 border border-[rgba(13,148,136,0.06)] rounded-xl p-4">
              {patient.medicalNotes}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}
