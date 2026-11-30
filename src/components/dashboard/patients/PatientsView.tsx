'use client';

import { PageHeader } from '@/components/dashboard/PageHeader';
import {
  AddPatientModal,
  PatientDetailsModal,
  PatientsTable,
} from '@/components/dashboard/patients';
import { Button } from '@/components/ui/button';
import { Pagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
import { usePatients } from '@/hooks';
import { UserPlus } from 'lucide-react';

export function PatientsView() {
  const {
    patients,
    total,
    totalPages,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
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
    <>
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
        <SearchBar placeholder="Search patients..." />
      </div>

      <PatientsTable
        patients={patients}
        isLoading={isLoading}
        onView={handleViewPatient}
        onDelete={handleDeletePatient}
      />

      <Pagination
        totalPages={totalPages}
        shownCount={showCount}
        totalCount={total}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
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
    </>
  );
}
