/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { api } from '@/lib/api-client';
import type { Patient, PatientsListResponse } from '@/types';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

export function usePatients() {
  const searchParams = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const sortBy = searchParams.get('sortBy') ?? '';
  const sortOrder = searchParams.get('sortOrder') ?? '';

  const page = Number(searchParams.get('page')) || 1;

  const [pageSize, setPageSize] = useState(10);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const batchSize = pageSize * 4;

  // Stores records at their actual positions.
  const cacheRef = useRef<Patient[]>([]);

  // Tracks which filters the cache belongs to.
  const cacheKeyRef = useRef('');

  // Tracks the currently active API request.
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const filtersKey = JSON.stringify({
      search,
      sortBy,
      sortOrder,
      pageSize,
    });

    // Cancel the previous request.
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;

    // Reset cache when filters or sorting change.
    if (cacheKeyRef.current !== filtersKey) {
      cacheRef.current = [];
      cacheKeyRef.current = filtersKey;
      setTotal(0);
    }

    const startIndex = (page - 1) * pageSize;
    const endIndex = page * pageSize;

    // Check whether the requested page is already cached.
    const cachedRecords = cacheRef.current.slice(startIndex, endIndex);

    if (
      total > 0 &&
      startIndex < total &&
      cachedRecords.length === Math.min(pageSize, total - startIndex) &&
      cachedRecords.every(Boolean)
    ) {
      setPatients(cachedRecords);
      setIsLoading(false);
      return;
    }

    // Handle pages beyond the available records.
    if (total > 0 && startIndex >= total) {
      setPatients([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Find the batch required by the selected page.
    const batchStart = Math.floor(startIndex / batchSize) * batchSize;

    // Create a new request controller.
    const controller = new AbortController();
    abortControllerRef.current = controller;

    async function fetchPatients() {
      try {
        const params = new URLSearchParams({
          skip: String(batchStart),
          take: String(batchSize),
        });

        if (search) params.set('search', search);

        if (sortBy && ['asc', 'desc'].includes(sortOrder)) {
          params.set('sortBy', sortBy);
          params.set('sortOrder', sortOrder);
        }

        const data = await api.get<PatientsListResponse>(
          `/api/patients?${params.toString()}`,
          {
            errorMessage: 'Failed to load patients.',
            signal: controller.signal,
          }
        );

        // Ignore aborted or outdated responses.
        if (!data || controller.signal.aborted || abortControllerRef.current !== controller) {
          return;
        }

        // Store records at their actual positions.
        (data.patients ?? []).forEach((patient, index) => {
          cacheRef.current[batchStart + index] = patient;
        });

        setTotal(data.total ?? 0);

        // Display only the currently requested page.
        setPatients(cacheRef.current.slice(startIndex, endIndex));
      } catch (error) {
        // Aborted requests are expected.
        if (!controller.signal.aborted) {
          throw error;
        }
      } finally {
        // Only the latest request can update loading state.
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
          setIsLoading(false);
        }
      }
    }

    void fetchPatients();

    // Abort the request when dependencies change or component unmounts.
    return () => {
      controller.abort();
    };
  }, [page, search, sortBy, sortOrder, pageSize]);

  const openAddModal = useCallback(() => setIsAddOpen(true), []);
  const closeAddModal = useCallback(() => setIsAddOpen(false), []);

  const handlePatientCreated = useCallback((newPatient: Patient) => {
    cacheRef.current = [newPatient, ...cacheRef.current];
    setPatients((prev) => [newPatient, ...prev].slice(0, pageSize));
    setTotal((prev) => prev + 1);
  }, [pageSize]);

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
      cacheRef.current = cacheRef.current.filter((item) => item?.id !== patient.id);
      setPatients((prev) => prev.filter((item) => item.id !== patient.id));
      setTotal((prev) => Math.max(0, prev - 1));
      setSelectedPatient((prev) => (prev?.id === patient.id ? null : prev));
    }
  }, []);

  const totalPages = Math.ceil(total / pageSize) || 1;
  const showCount = (page - 1) * pageSize + patients.length;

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
    handleDeletePatient,
  };
}
