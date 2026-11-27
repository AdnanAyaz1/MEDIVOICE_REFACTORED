'use client';

import { motion } from 'framer-motion';
import { PageHeader } from '@/components/dashboard/PageHeader';
import {
  BillingFaqSection,
  BillingView,
  EnterpriseContactBanner,
} from '@/components/dashboard/billing';
import { BILLING_PAGE_VARIANTS } from '@/constants/billing';

export default function BillingPage() {
  return (
    <motion.div
      className="space-y-6"
      variants={BILLING_PAGE_VARIANTS}
      initial="hidden"
      animate="visible"
    >
      <PageHeader
        title="Plans & Billing"
        description="Choose the right AI voice receptionist plan and payment schedule for your clinic."
      />

      <BillingView />
      {/* FAQ Section */}
      <BillingFaqSection />

      {/* Enterprise / Hospital Network Banner */}
      <EnterpriseContactBanner />
    </motion.div>
  );
}
