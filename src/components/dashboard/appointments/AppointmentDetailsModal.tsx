'use client';

import { Modal } from '@/components/ui/modal/Modal';
import { AppointmentInfoCard } from './AppointmentInfoCard';
import { APPOINTMENT_STATUS_CONFIG } from '@/constants';
import { formatDate, formatTime, formatDurationMinutes } from '@/lib/utils';
import type { AppointmentDetailsModalProps } from '@/types';

export function AppointmentDetailsModal({
  appointment,
  open,
  onClose,
}: AppointmentDetailsModalProps) {
  const status =
    appointment
      ? (APPOINTMENT_STATUS_CONFIG[appointment.status] ?? APPOINTMENT_STATUS_CONFIG.scheduled)
      : APPOINTMENT_STATUS_CONFIG.scheduled;

  return (
    <Modal open={open && Boolean(appointment)} onClose={onClose} title="Appointment Details" size="lg">
      {appointment && (
        <div className="space-y-5">
        {/* Patient & Status */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {appointment.patientName || 'Unknown Patient'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{appointment.patientPhone}</p>
          </div>
          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${status.className}`}>
            {status.label}
          </span>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <AppointmentInfoCard label="Date" value={formatDate(appointment.date)} />
          <AppointmentInfoCard label="Time" value={formatTime(appointment.date)} />
          <AppointmentInfoCard label="Duration" value={formatDurationMinutes(appointment.duration, true)} />
        </div>

        {/* Reason */}
        {appointment.reason && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Reason</h4>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50/80 border border-[rgba(13,148,136,0.06)] rounded-xl p-4">
              {appointment.reason}
            </p>
          </div>
        )}

        {/* Notes */}
        {appointment.notes && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Notes</h4>
            <p className="text-sm text-slate-700 leading-relaxed bg-slate-50/80 border border-[rgba(13,148,136,0.06)] rounded-xl p-4">
              {appointment.notes}
            </p>
          </div>
        )}

        {/* Created */}
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-50/80 border border-[rgba(13,148,136,0.06)]">
          <span className="text-xs font-medium text-slate-500">Booked on:</span>
          <span className="text-xs font-semibold text-slate-700">
            {formatDate(appointment.createdAt)} at {formatTime(appointment.createdAt)}
          </span>
          </div>
        </div>
      )}
    </Modal>
  );
}
