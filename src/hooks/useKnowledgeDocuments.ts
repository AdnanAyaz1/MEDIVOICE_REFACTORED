'use client';

import { useTableData } from '@/hooks/useTableData';
import { api } from '@/lib/api-client';
import type {
  Document,
  DocumentsListResponse,
  IngestDocumentResponse,
} from '@/types';
import { useCallback, useState } from 'react';

const DOCUMENT_FILTER_KEYS = ['status'] as const;

export function useKnowledgeDocuments() {
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [documentToDelete, setDocumentToDelete] = useState<Document | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const {
    items: documents,
    setItems: setDocuments,
    total,
    setTotal,
    totalPages,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    cacheRef,
  } = useTableData<Document, DocumentsListResponse>({
    endpoint: '/api/documents',
    filterKeys: DOCUMENT_FILTER_KEYS,
    errorMessage: 'Failed to load documents.',
    extractItems: (data) => data.documents ?? [],
    extractTotal: (data) => data.total ?? 0,
  });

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
  }, [cacheRef, pageSize, setDocuments, setTotal]);

  const handleViewDocument = useCallback((doc: Document) => {
    setSelectedDocument(doc);
  }, []);

  const closeDocumentModal = useCallback(() => {
    setSelectedDocument(null);
  }, []);

  const handleDeleteDocument = useCallback((doc: Document) => {
    setDocumentToDelete(doc);
  }, []);

  const cancelDeleteDocument = useCallback(() => {
    if (!isDeleting) {
      setDocumentToDelete(null);
    }
  }, [isDeleting]);

  const confirmDeleteDocument = useCallback(async () => {
    if (!documentToDelete) return;
    setIsDeleting(true);
    try {
      const data = await api.delete<{ deleted: boolean; id: string }>(
        `/api/documents/${documentToDelete.id}`,
        {
          showSuccess: true,
          successMessage: 'Document deleted.',
          errorMessage: 'Failed to delete document.',
        }
      );

      if (data?.deleted) {
        cacheRef.current = cacheRef.current.filter((item) => item?.id !== documentToDelete.id);
        setDocuments((prev) => prev.filter((item) => item.id !== documentToDelete.id));
        setTotal((prev) => (prev > 0 ? prev - 1 : 0));
        setSelectedDocument((prev) => (prev?.id === documentToDelete.id ? null : prev));
        setDocumentToDelete(null);
      }
    } finally {
      setIsDeleting(false);
    }
  }, [cacheRef, documentToDelete, setDocuments, setTotal]);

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
    closeDocumentModal,
    isUploadOpen,
    openUploadModal,
    closeUploadModal,
    handleUploadDocument,
    handleViewDocument,
    documentToDelete,
    isDeleting,
    handleDeleteDocument,
    cancelDeleteDocument,
    confirmDeleteDocument,
  };
}
