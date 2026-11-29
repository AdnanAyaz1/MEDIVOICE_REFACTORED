'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api-client';
import { buildTableQueryString } from '@/lib/table-query';
import type {
  Document,
  DocumentsListResponse,
  IngestDocumentResponse,
} from '@/types';
import { useTablePagination } from './useTablePagination';
import type { SortDirection } from './useTableSort';

const INITIAL_PAGE_SIZE = 15;
const INITIAL_BATCH_SIZE = INITIAL_PAGE_SIZE * 4;

export function useKnowledgeDocuments() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<SortDirection>(null);
  const requestIdRef = useRef(0);

  const buildQuery = useCallback(
    (skip: number, take: number) =>
      buildTableQueryString({
        skip,
        take,
        search: searchQuery,
        filters: { status: statusFilter },
        sortBy,
        sortOrder,
      }),
    [searchQuery, statusFilter, sortBy, sortOrder]
  );

  const fetchDocuments = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setIsLoading(true);
    const data = await api.get<DocumentsListResponse>(
      `/api/documents?${buildQuery(0, INITIAL_BATCH_SIZE)}`,
      {
        errorMessage: 'Failed to load documents.',
      }
    );

    if (requestId !== requestIdRef.current) return;

    if (data) {
      const list = data.documents ?? [];
      setDocuments(list);
      setLoadedCount(list.length);
      setTotalCount(data.total ?? list.length);
    }

    setIsLoading(false);
  }, [buildQuery]);

  const fetchMoreDocuments = useCallback(
    async (skip: number, take: number) => {
      const requestId = requestIdRef.current;
      const data = await api.get<DocumentsListResponse>(
        `/api/documents?${buildQuery(skip, take)}`,
        {
          errorMessage: 'Failed to load more documents.',
        }
      );

      if (requestId !== requestIdRef.current) return;

      if (data?.documents?.length) {
        setDocuments((prev) => [...prev, ...data.documents]);
        setLoadedCount((prev) => prev + data.documents.length);
        setTotalCount(data.total ?? 0);
      }
    },
    [buildQuery]
  );

  const pagination = useTablePagination({
    items: documents,
    totalCount,
    loadedCount,
    initialPageSize: INITIAL_PAGE_SIZE,
    onFetchMore: fetchMoreDocuments,
  });
  const { resetPage } = pagination;

  useEffect(() => {
    resetPage();
    void fetchDocuments();
  }, [resetPage, fetchDocuments]);

  const handleSort = useCallback((nextSortBy: string | null, nextSortOrder: SortDirection) => {
    setSortBy(nextSortBy);
    setSortOrder(nextSortOrder);
  }, []);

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

    setDocuments((prev) => [newDoc, ...prev]);
    setLoadedCount((prev) => prev + 1);
    setTotalCount((prev) => prev + 1);
  }, []);

  const handleViewDocument = useCallback((doc: Document) => {
    setSelectedDocument(doc);
  }, []);

  const handleDeleteDocument = useCallback((doc: Document) => {
    void doc;
  }, []);

  return {
    documents,
    paginatedDocuments: pagination.paginatedItems,
    pagination,
    isLoading,
    handleSearch: setSearchQuery,
    handleStatusFilter: setStatusFilter,
    handleSort,
    selectedDocument,
    setSelectedDocument,
    isUploadOpen,
    openUploadModal,
    closeUploadModal,
    handleUploadDocument,
    handleViewDocument,
    handleDeleteDocument,
    refetchDocuments: fetchDocuments,
  };
}
