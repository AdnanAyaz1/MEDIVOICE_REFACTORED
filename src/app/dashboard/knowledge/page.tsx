'use client';

import { motion } from 'framer-motion';
import { Upload } from 'lucide-react';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { KnowledgeBaseTable, UploadDocumentModal } from '@/components/dashboard/knowledge';
import { Button } from '@/components/ui/button';
import { TableFilter } from '@/components/ui/filter';
import { Pagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
import {
  DOCUMENT_COLUMN_FILTERS,
  KNOWLEDGE_PAGE_VARIANTS,
} from '@/constants/knowledge';
import { useKnowledgeDocuments } from '@/hooks/useKnowledgeDocuments';

export default function KnowledgePage() {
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
    <motion.div
      className="space-y-6"
      variants={KNOWLEDGE_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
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

        <TableFilter
          label="Status"
          paramKey="status"
          options={DOCUMENT_COLUMN_FILTERS[0].options}
        />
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
    </motion.div>
  );
}
