'use client';

import { PageHeader } from '@/components/dashboard/PageHeader';
import {
  DocumentDetailsModal,
  KnowledgeBaseTable,
  UploadDocumentModal,
} from '@/components/dashboard/knowledge';
import { Button } from '@/components/ui/button';
import { ConfirmDeleteModal } from '@/components/ui/modal';
import { Pagination } from '@/components/ui/pagination';
import { TableToolbar } from '@/components/ui/tables';
import { DOCUMENT_COLUMN_FILTERS } from '@/constants/knowledge';
import { useKnowledgeDocuments } from '@/hooks';
import { Upload } from 'lucide-react';

export function KnowledgeView() {
  const {
    documents,
    total,
    totalPages,
    isLoading,
    showCount,
    pageSize,
    setPageSize,
    isUploadOpen,
    openUploadModal,
    closeUploadModal,
    selectedDocument,
    closeDocumentModal,
    handleUploadDocument,
    handleViewDocument,
    documentToDelete,
    isDeleting,
    handleDeleteDocument,
    cancelDeleteDocument,
    confirmDeleteDocument,
  } = useKnowledgeDocuments();

  return (
    <>
      <PageHeader
        title="Knowledge Base"
        description="Upload and manage clinic documents so your AI receptionist can answer patient questions accurately."
        actions={
          <Button
            type="button"
            variant="teal"
            onClick={openUploadModal}
            leftIcon={<Upload className="w-4 h-4" />}
          >
            Upload Document
          </Button>
        }
      />

      <TableToolbar searchPlaceholder="Search documents..." filters={DOCUMENT_COLUMN_FILTERS} />

      <KnowledgeBaseTable
        documents={documents}
        isLoading={isLoading}
        onView={handleViewDocument}
        onDelete={handleDeleteDocument}
      />

      <Pagination
        totalPages={totalPages}
        shownCount={showCount}
        totalCount={total}
        pageSize={pageSize}
        isLoading={isLoading}
        onPageSizeChange={setPageSize}
      />

      <UploadDocumentModal
        open={isUploadOpen}
        onClose={closeUploadModal}
        onUpload={handleUploadDocument}
      />

      <DocumentDetailsModal
        document={selectedDocument}
        open={Boolean(selectedDocument)}
        onClose={closeDocumentModal}
      />

      <ConfirmDeleteModal
        open={Boolean(documentToDelete)}
        onClose={cancelDeleteDocument}
        onConfirm={confirmDeleteDocument}
        title="Delete Document"
        description="This will remove the document and all indexed chunks from your AI receptionist knowledge base."
        itemName={documentToDelete?.title}
        isLoading={isDeleting}
      />
    </>
  );
}
