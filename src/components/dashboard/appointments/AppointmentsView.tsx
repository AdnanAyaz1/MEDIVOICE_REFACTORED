'use client';

import {
  AppointmentDetailsModal,
  AppointmentStatsCards,
  AppointmentsTable,
} from '@/components/dashboard/appointments';
import { TableFilter } from '@/components/ui/filter';
import { Pagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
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

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar placeholder="Search appointments..." />

        {APPOINTMENT_COLUMN_FILTERS.map((filter) => (
          <TableFilter
            key={filter.columnId}
            label={filter.label}
            paramKey={filter.columnId}
            options={filter.options}
          />
        ))}
      </div>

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
