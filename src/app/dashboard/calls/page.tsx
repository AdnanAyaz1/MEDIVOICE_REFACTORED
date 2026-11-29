'use client';

import { PageHeader } from '@/components/dashboard/PageHeader';
import { CallsTable } from '@/components/dashboard/calls';
import { TableFilter } from '@/components/ui/filter';
import { Pagination } from '@/components/ui/pagination';
import { SearchBar } from '@/components/ui/search';
import { CALLS_PAGE_VARIANTS, CALL_COLUMN_FILTERS } from '@/constants/calls';
import { useCalls } from '@/hooks/useCalls';
import { motion } from 'framer-motion';

export default function CallsPage() {
  const { calls, total, totalPages, isLoading, showCount, pageSize, setPageSize } = useCalls();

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
        <SearchBar placeholder="Search calls..." />

        <TableFilter label="Outcome" paramKey="outcome" options={CALL_COLUMN_FILTERS[0].options} />

        <TableFilter
          label="Sentiment"
          paramKey="sentiment"
          options={CALL_COLUMN_FILTERS[1].options}
        />
      </div>

      <CallsTable calls={calls} isLoading={isLoading} />

      <Pagination
        totalPages={totalPages}
        shownCount={showCount}
        totalCount={total}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
      />
    </motion.div>
  );
}
