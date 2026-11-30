'use client';

import {
  AppointmentDetailsModal,
  AppointmentStatsCards,
  AppointmentsTable,
} from '@/components/dashboard/appointments';
import { Pagination } from '@/components/ui/pagination';
import { TableToolbar } from '@/components/ui/tables';
import { APPOINTMENT_COLUMN_FILTERS } from '@/constants/appointments';
import { useAppointments } from '@/hooks';

export function AppointmentsView() {
  const {
    appointments,
    total,
    totalPages,
    stats,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    selectedAppointment,
    handleViewAppointment,
    closeAppointmentModal,
    handleCancelAppointment,
  } = useAppointments();

  return (
    <>
      <AppointmentStatsCards stats={stats} />

      <TableToolbar
        searchPlaceholder="Search appointments..."
        filters={APPOINTMENT_COLUMN_FILTERS}
      />

      <AppointmentsTable
        appointments={appointments}
        isLoading={isLoading}
        onView={handleViewAppointment}
        onCancel={handleCancelAppointment}
      />

      <Pagination
        totalPages={totalPages}
        shownCount={showCount}
        totalCount={total}
        pageSize={pageSize}
        isLoading={isLoading}
        onPageSizeChange={setPageSize}
      />

      <AppointmentDetailsModal
        appointment={selectedAppointment}
        open={Boolean(selectedAppointment)}
        onClose={closeAppointmentModal}
      />
    </>
  );
}
