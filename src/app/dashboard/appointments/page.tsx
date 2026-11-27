'use client';

import { PageHeader } from '@/components/dashboard/PageHeader';
import {
  AppointmentDetailsModal,
  AppointmentStatsCards,
  AppointmentsTable,
} from '@/components/dashboard/appointments';
import { TableFilter } from '@/components/ui/filter';
import { TablePagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
import {
  APPOINTMENT_COLUMN_FILTERS,
  APPOINTMENT_PAGE_VARIANTS,
} from '@/constants/appointments';
import { useAppointments } from '@/hooks/useAppointments';
import { motion } from 'framer-motion';

export default function AppointmentsPage() {
  const {
    paginatedAppointments,
    stats,
    pagination,
    isLoading,
    handleSearch,
    handleStatusFilter,
    handleSort,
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
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search appointments..."
        />

        <TableFilter
          label="Status"
          options={APPOINTMENT_COLUMN_FILTERS[0].options}
          onFilter={handleStatusFilter}
        />
      </div>

      <AppointmentsTable
        appointments={paginatedAppointments}
        onSort={handleSort}
        isLoading={isLoading}
        onView={handleViewAppointment}
        onCancel={handleCancelAppointment}
      />

      <TablePagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        totalItems={pagination.totalItems}
        pageSize={pagination.pageSize}
        isFetchingMore={pagination.isFetchingMore}
        onPageChange={pagination.goToPage}
        onPageSizeChange={pagination.changePageSize}
      />

      <AppointmentDetailsModal
        appointment={selectedAppointment}
        open={Boolean(selectedAppointment)}
        onClose={closeAppointmentModal}
      />
    </motion.div>
  );
}
