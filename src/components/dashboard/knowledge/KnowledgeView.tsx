'use client';

import { PageHeader } from '@/components/dashboard/PageHeader';
import { KnowledgeBaseTable, UploadDocumentModal } from '@/components/dashboard/knowledge';
import { Button } from '@/components/ui/button';
import { TableFilter } from '@/components/ui/filter';
import { Pagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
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
    handleUploadDocument,
    handleViewDocument,
    handleDeleteDocument,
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

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar placeholder="Search documents..." />

        {DOCUMENT_COLUMN_FILTERS.map((filter) => (
          <TableFilter
            key={filter.columnId}
            label={filter.label}
            paramKey={filter.columnId}
            options={filter.options}
          />
        ))}
      </div>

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
        onPageSizeChange={setPageSize}
      />

      <UploadDocumentModal
        open={isUploadOpen}
        onClose={closeUploadModal}
        onUpload={handleUploadDocument}
      />
    </>
  );
}
