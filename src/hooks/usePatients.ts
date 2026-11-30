'use client';

import { useTableData } from '@/hooks/useTableData';
import { api } from '@/lib/api-client';
import type { Patient, PatientsListResponse } from '@/types';
import { useCallback, useState } from 'react';

export function usePatients() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [patientToDelete, setPatientToDelete] = useState<Patient | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const {
    items: patients,
    setItems: setPatients,
    total,
    setTotal,
    totalPages,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    cacheRef,
  } = useTableData<Patient, PatientsListResponse>({
    endpoint: '/api/patients',
    errorMessage: 'Failed to load patients.',
    extractItems: (data) => data.patients ?? [],
    extractTotal: (data) => data.total ?? 0,
  });

  const openAddModal = useCallback(() => setIsAddOpen(true), []);
  const closeAddModal = useCallback(() => setIsAddOpen(false), []);

  const handlePatientCreated = useCallback((newPatient: Patient) => {
    cacheRef.current = [newPatient, ...cacheRef.current];
    setPatients((prev) => [newPatient, ...prev].slice(0, pageSize));
    setTotal((prev) => prev + 1);
  }, [cacheRef, pageSize, setPatients, setTotal]);

  const handleViewPatient = useCallback((patient: Patient) => {
    setSelectedPatient(patient);
  }, []);

  const closePatientModal = useCallback(() => {
    setSelectedPatient(null);
  }, []);

  const handleDeletePatient = useCallback((patient: Patient) => {
    setPatientToDelete(patient);
  }, []);

  const cancelDeletePatient = useCallback(() => {
    if (!isDeleting) {
      setPatientToDelete(null);
    }
  }, [isDeleting]);

  const confirmDeletePatient = useCallback(async () => {
    if (!patientToDelete) return;
    setIsDeleting(true);
    try {
      const data = await api.delete<{ deleted: boolean; id: string }>(
        `/api/patients/${patientToDelete.id}`,
        {
          showSuccess: true,
          successMessage: 'Patient record deleted.',
          errorMessage: 'Failed to delete patient record.',
        }
      );

      if (data?.deleted) {
        cacheRef.current = cacheRef.current.filter((item) => item?.id !== patientToDelete.id);
        setPatients((prev) => prev.filter((item) => item.id !== patientToDelete.id));
        setTotal((prev) => (prev > 0 ? prev - 1 : 0));
        setSelectedPatient((prev) => (prev?.id === patientToDelete.id ? null : prev));
        setPatientToDelete(null);
      }
    } finally {
      setIsDeleting(false);
    }
  }, [cacheRef, patientToDelete, setPatients, setTotal]);

  return {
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
    patientToDelete,
    isDeleting,
    handleDeletePatient,
    cancelDeletePatient,
    confirmDeletePatient,
  };
}
