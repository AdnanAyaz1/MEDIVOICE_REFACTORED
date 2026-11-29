/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { api } from '@/lib/api-client';
import type {
  Document,
  DocumentsListResponse,
  IngestDocumentResponse,
} from '@/types';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

export function useKnowledgeDocuments() {
  const searchParams = useSearchParams();

  const search = searchParams.get('search') ?? '';
  const status = searchParams.get('status') ?? '';
  const sortBy = searchParams.get('sortBy') ?? '';
  const sortOrder = searchParams.get('sortOrder') ?? '';

  const page = Number(searchParams.get('page')) || 1;

  const [pageSize, setPageSize] = useState(10);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const batchSize = pageSize * 4;

  // Stores records at their actual positions.
  const cacheRef = useRef<Document[]>([]);

  // Tracks which filters the cache belongs to.
  const cacheKeyRef = useRef('');

  // Tracks the currently active API request.
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const filtersKey = JSON.stringify({
      search,
      status,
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
      setDocuments(cachedRecords);
      setIsLoading(false);
      return;
    }

    // Handle pages beyond the available records.
    if (total > 0 && startIndex >= total) {
      setDocuments([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    // Find the batch required by the selected page.
    const batchStart = Math.floor(startIndex / batchSize) * batchSize;

    // Create a new request controller.
    const controller = new AbortController();
    abortControllerRef.current = controller;

    async function fetchDocuments() {
      try {
        const params = new URLSearchParams({
          skip: String(batchStart),
          take: String(batchSize),
        });

        if (search) params.set('search', search);

        if (status && status !== 'all') {
          params.set('status', status);
        }

        if (sortBy && ['asc', 'desc'].includes(sortOrder)) {
          params.set('sortBy', sortBy);
          params.set('sortOrder', sortOrder);
        }

        const data = await api.get<DocumentsListResponse>(
          `/api/documents?${params.toString()}`,
          {
            errorMessage: 'Failed to load documents.',
            signal: controller.signal,
          }
        );

        // Ignore aborted or outdated responses.
        if (!data || controller.signal.aborted || abortControllerRef.current !== controller) {
          return;
        }

        // Store records at their actual positions.
        (data.documents ?? []).forEach((doc, index) => {
          cacheRef.current[batchStart + index] = doc;
        });

        setTotal(data.total ?? 0);

        // Display only the currently requested page.
        setDocuments(cacheRef.current.slice(startIndex, endIndex));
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

    void fetchDocuments();

    // Abort the request when dependencies change or component unmounts.
    return () => {
      controller.abort();
    };
  }, [page, search, status, sortBy, sortOrder, pageSize]);

  const openUploadModal = useCallback(() => setIsUploadOpen(true), []);
  const closeUploadModal = useCallback(() => setIsUploadOpen(false), []);

  const handleUploadDocument = useCallback(async (file: File, title?: string) => {
    const formData = new FormData();
    formData.append('file', file);
    if (title) {
      formData.append('title', title);
    }

    const data = await api.post<IngestDocumentResponse>('/api/ingest', {
      body: formData,
      showSuccess: true,
      successMessage: 'Document uploaded and indexed successfully.',
    });

    if (!data) {
      throw new Error('Failed to upload document.');
    }

    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'txt';
    const newDoc: Document = {
      id: data.documentId,
      title: title || file.name,
      content: '',
      preview: `${data.totalChunks} chunks • ${data.totalCharacters} characters`,
      status: 'ready',
      fileType: ext,
      fileSize: file.size,
      originalFilename: file.name,
      createdAt: new Date().toISOString(),
    };

    cacheRef.current = [newDoc, ...cacheRef.current];
    setDocuments((prev) => [newDoc, ...prev].slice(0, pageSize));
    setTotal((prev) => prev + 1);
  }, [pageSize]);

  const handleViewDocument = useCallback((doc: Document) => {
    setSelectedDocument(doc);
  }, []);

  const handleDeleteDocument = useCallback((doc: Document) => {
    void doc;
  }, []);

  const totalPages = Math.ceil(total / pageSize) || 1;
  const showCount = (page - 1) * pageSize + documents.length;

  return {
    documents,
    total,
    totalPages,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    selectedDocument,
    setSelectedDocument,
    isUploadOpen,
    openUploadModal,
    closeUploadModal,
    handleUploadDocument,
    handleViewDocument,
    handleDeleteDocument,
  };
}
