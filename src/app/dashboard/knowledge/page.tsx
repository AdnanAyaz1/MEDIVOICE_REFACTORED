'use client';

import { KnowledgeView } from '@/components/dashboard/knowledge';
import { KNOWLEDGE_PAGE_VARIANTS } from '@/constants/knowledge';
import { motion } from 'framer-motion';

export default function KnowledgePage() {
  return (
    <motion.div
      className="space-y-6"
      variants={KNOWLEDGE_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <KnowledgeView />
    </motion.div>
  );
}
