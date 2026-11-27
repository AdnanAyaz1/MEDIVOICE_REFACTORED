'use client';

import { motion } from 'framer-motion';
import { UserPlus } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/PageHeader';
import {
  AddPatientModal,
  PatientDetailsModal,
  PatientsTable,
} from '@/components/dashboard/patients';
import { Button } from '@/components/ui/button';
import { TablePagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
import { PATIENTS_PAGE_VARIANTS } from '@/constants/patients';
import { usePatients } from '@/hooks/usePatients';

export default function PatientsPage() {
  const {
    paginatedPatients,
    pagination,
    isLoading,
    handleSearch,
    handleSort,
    selectedPatient,
    isAddOpen,
    openAddModal,
    closeAddModal,
    handlePatientCreated,
    handleViewPatient,
    closePatientModal,
    handleDeletePatient,
  } = usePatients();

  return (
    <motion.div
      className="space-y-6"
      variants={PATIENTS_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Patients"
        description="Manage clinic patient records, contact details, and call or appointment history."
        actions={
          <Button
            type="button"
            variant="teal"
            onClick={openAddModal}
            leftIcon={<UserPlus className="w-4 h-4" />}
          >
            Add Patient
          </Button>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search patients..."
        />
      </div>

      <PatientsTable
        patients={paginatedPatients}
        onSort={handleSort}
        isLoading={isLoading}
        onView={handleViewPatient}
        onDelete={handleDeletePatient}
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

      <PatientDetailsModal
        patient={selectedPatient}
        open={Boolean(selectedPatient)}
        onClose={closePatientModal}
      />

      <AddPatientModal
        open={isAddOpen}
        onClose={closeAddModal}
        onCreated={handlePatientCreated}
      />
    </motion.div>
  );
}
