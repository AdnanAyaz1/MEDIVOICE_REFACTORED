'use client';

import { PatientsView } from '@/components/dashboard/patients';
import { PATIENTS_PAGE_VARIANTS } from '@/constants/patients';
import { motion } from 'framer-motion';

export default function PatientsPage() {
  return (
    <motion.div
      className="space-y-6"
      variants={PATIENTS_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PatientsView />
    </motion.div>
  );
}
