'use client';

import { PageHeader } from '@/components/dashboard/PageHeader';
import { AppointmentsView } from '@/components/dashboard/appointments';
import { APPOINTMENT_PAGE_VARIANTS } from '@/constants/appointments';
import { motion } from 'framer-motion';

export default function AppointmentsPage() {
  return (
    <motion.div
      className="space-y-6"
      variants={APPOINTMENT_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Appointments"
        description="Track scheduled, confirmed, completed, and cancelled clinic appointments."
      />

      <AppointmentsView />
    </motion.div>
  );
}
