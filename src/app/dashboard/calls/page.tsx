'use client';

import { PageHeader } from '@/components/dashboard/PageHeader';
import { CallAgentTrigger, CallsView } from '@/components/dashboard/calls';
import { CALLS_PAGE_VARIANTS } from '@/constants/calls';
import { motion } from 'framer-motion';

export default function CallsPage() {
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
        actions={<CallAgentTrigger />}
      />

      <CallsView />
    </motion.div>
  );
}
