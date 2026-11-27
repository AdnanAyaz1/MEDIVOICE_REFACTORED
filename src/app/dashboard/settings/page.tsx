'use client';

import { motion } from 'framer-motion';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { GeneralSettings } from '@/components/dashboard/settings';
import { SETTINGS_PAGE_VARIANTS } from '@/constants';

export default function SettingsPage() {
  return (
    <motion.div
      className="space-y-6"
      variants={SETTINGS_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Clinic Details & Settings"
        description="View and manage your registered clinic profile and configurations."
      />

      <GeneralSettings />
    </motion.div>
  );
}
