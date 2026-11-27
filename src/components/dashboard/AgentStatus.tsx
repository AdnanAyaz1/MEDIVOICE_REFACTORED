'use client';

import { motion } from 'framer-motion';
import { EASE } from '@/constants';

export function AgentStatus() {
  return (
    <motion.div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-[rgba(13,148,136,0.1)] shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
      </span>
      <span className="text-xs font-semibold text-slate-600">Agent Online</span>
    </motion.div>
  );
}
