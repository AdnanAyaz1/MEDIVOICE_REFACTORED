'use client';

import { motion } from 'framer-motion';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { CallDetailsModal, CallsTable } from '@/components/dashboard/calls';
import { TableFilter } from '@/components/ui/filter';
import { TablePagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
import {
  CALLS_PAGE_VARIANTS,
  CALL_COLUMN_FILTERS,
} from '@/constants/calls';
import { useCalls } from '@/hooks/useCalls';

export default function CallsPage() {
  const {
    paginatedCalls,
    pagination,
    isLoading,
    handleSearch,
    handleOutcomeFilter,
    handleSentimentFilter,
    handleSort,
    selectedCall,
    handleViewCall,
    closeCallModal,
    handleDeleteCall,
  } = useCalls();

  return (
    <motion.div
      className="space-y-6"
      variants={CALLS_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Call Logs"
        description="Review AI receptionist call transcripts, summaries, and outcomes."
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar
          onSearch={handleSearch}
          placeholder="Search calls..."
        />

        <TableFilter
          label="Outcome"
          options={CALL_COLUMN_FILTERS[0].options}
          onFilter={handleOutcomeFilter}
        />

        <TableFilter
          label="Sentiment"
          options={CALL_COLUMN_FILTERS[1].options}
          onFilter={handleSentimentFilter}
        />
      </div>

      <CallsTable
        calls={paginatedCalls}
        onSort={handleSort}
        isLoading={isLoading}
        onView={handleViewCall}
        onDelete={handleDeleteCall}
      />

      <TablePagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        totalItems={pagination.totalItems}
        pageSize={pagination.pageSize}
        isFetchingMore={pagination.isFetchingMore}
        onPageChange={pagination.goToPage}
        onPageSizeChange={pagination.changePageSize}
      />

      <CallDetailsModal
        call={selectedCall}
        open={Boolean(selectedCall)}
        onClose={closeCallModal}
      />
    </motion.div>
  );
}
