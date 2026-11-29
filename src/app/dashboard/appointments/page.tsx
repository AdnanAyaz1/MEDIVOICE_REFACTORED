'use client';

import { PageHeader } from '@/components/dashboard/PageHeader';
import {
  AppointmentDetailsModal,
  AppointmentStatsCards,
  AppointmentsTable,
} from '@/components/dashboard/appointments';
import { TableFilter } from '@/components/ui/filter';
import { Pagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
import {
  APPOINTMENT_COLUMN_FILTERS,
  APPOINTMENT_PAGE_VARIANTS,
} from '@/constants/appointments';
import { useAppointments } from '@/hooks/useAppointments';
import { motion } from 'framer-motion';

export default function AppointmentsPage() {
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
    <motion.div
      className="space-y-6"
      variants={APPOINTMENT_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Appointments"
        description="Track scheduled, confirmed, completed, and cancelled clinic appointments."
      />

      <AppointmentStatsCards stats={stats} />

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar placeholder="Search appointments..." />

        <TableFilter
          label="Status"
          paramKey="status"
          options={APPOINTMENT_COLUMN_FILTERS[0].options}
        />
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
    </motion.div>
  );
}
