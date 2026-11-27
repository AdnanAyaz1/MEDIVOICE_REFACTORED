'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api-client';
import { buildTableQueryString } from '@/lib/table-query';
import type { Patient, PatientsListResponse } from '@/types';
import { useTablePagination } from './useTablePagination';
import type { SortDirection } from './useTableSort';

const INITIAL_PAGE_SIZE = 15;
const INITIAL_BATCH_SIZE = INITIAL_PAGE_SIZE * 4;

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<SortDirection>(null);
  const requestIdRef = useRef(0);

  const buildQuery = useCallback(
    (skip: number, take: number) =>
      buildTableQueryString({
        skip,
        take,
        search: searchQuery,
        sortBy,
        sortOrder,
      }),
    [searchQuery, sortBy, sortOrder]
  );

  const fetchPatients = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    const data = await api.get<PatientsListResponse>(
      `/api/patients?${buildQuery(0, INITIAL_BATCH_SIZE)}`,
      {
        errorMessage: 'Failed to load patients.',
      }
    );

    if (requestId !== requestIdRef.current) return;

    if (data) {
      const list = data.patients ?? [];
      setPatients(list);
      setLoadedCount(list.length);
      setTotalCount(data.total ?? list.length);
    }

    setIsLoading(false);
  }, [buildQuery]);

  const fetchMorePatients = useCallback(
    async (skip: number, take: number) => {
      const requestId = requestIdRef.current;
      const data = await api.get<PatientsListResponse>(
        `/api/patients?${buildQuery(skip, take)}`,
        {
          errorMessage: 'Failed to load more patients.',
        }
      );

      if (requestId !== requestIdRef.current) return;

      if (data?.patients?.length) {
        setPatients((prev) => [...prev, ...data.patients]);
        setLoadedCount((prev) => prev + data.patients.length);
        setTotalCount(data.total ?? 0);
      }
    },
    [buildQuery]
  );

  const pagination = useTablePagination({
    items: patients,
    totalCount,
    loadedCount,
    initialPageSize: INITIAL_PAGE_SIZE,
    onFetchMore: fetchMorePatients,
  });
  const { resetPage } = pagination;

  useEffect(() => {
    resetPage();
    void fetchPatients();
  }, [resetPage, fetchPatients]);

  const handleSort = useCallback((nextSortBy: string | null, nextSortOrder: SortDirection) => {
    setSortBy(nextSortBy);
    setSortOrder(nextSortOrder);
  }, []);

  const openAddModal = useCallback(() => setIsAddOpen(true), []);
  const closeAddModal = useCallback(() => setIsAddOpen(false), []);

  const handlePatientCreated = useCallback((newPatient: Patient) => {
    setPatients((prev) => [newPatient, ...prev]);
    setLoadedCount((prev) => prev + 1);
    setTotalCount((prev) => prev + 1);
  }, []);

  const handleViewPatient = useCallback((patient: Patient) => {
    setSelectedPatient(patient);
  }, []);

  const closePatientModal = useCallback(() => {
    setSelectedPatient(null);
  }, []);

  const handleDeletePatient = useCallback(async (patient: Patient) => {
    const data = await api.delete<{ deleted: boolean; id: string }>(
      `/api/patients/${patient.id}`,
      {
        showSuccess: true,
        successMessage: 'Patient record deleted.',
        errorMessage: 'Failed to delete patient record.',
      }
    );

    if (data?.deleted) {
      setPatients((prev) => prev.filter((item) => item.id !== patient.id));
      setLoadedCount((prev) => Math.max(0, prev - 1));
      setTotalCount((prev) => Math.max(0, prev - 1));
      setSelectedPatient((prev) => (prev?.id === patient.id ? null : prev));
    }
  }, []);

  return {
    patients,
    paginatedPatients: pagination.paginatedItems,
    pagination,
    isLoading,
    handleSearch: setSearchQuery,
    handleSort,
    selectedPatient,
    isAddOpen,
    openAddModal,
    closeAddModal,
    handlePatientCreated,
    handleViewPatient,
    closePatientModal,
    handleDeletePatient,
    refetchPatients: fetchPatients,
  };
}
