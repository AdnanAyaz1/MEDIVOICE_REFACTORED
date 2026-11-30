'use client';

import { motion } from 'framer-motion';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { AppointmentDetailsModal } from '@/components/dashboard/appointments';
import { FullCalendarView } from '@/components/dashboard/calendar';
import { SettingsSkeleton } from '@/components/skeletons';
import { TableFilter } from '@/components/ui/filter';
import { APPOINTMENT_COLUMN_FILTERS, APPOINTMENT_PAGE_VARIANTS } from '@/constants';
import { useCalendarView } from '@/hooks';

export default function CalendarPage() {
  const {
    events,
    isLoading,
    selectedAppointment,
    handleSelectAppointment,
    closeAppointmentModal,
  } = useCalendarView();

  return (
    <>
      <motion.div
        className="space-y-6"
        variants={APPOINTMENT_PAGE_VARIANTS}
        initial="hidden"
        animate="visible"
      >
        <PageHeader
          title="Calendar"
          description="View and manage clinic appointments across month, week, and day views."
          actions={
            <TableFilter
              label="Status"
              paramKey="status"
              options={APPOINTMENT_COLUMN_FILTERS[0].options}
              align="right"
            />
          }
        />

        {isLoading ? (
          <SettingsSkeleton />
        ) : (
          <FullCalendarView
            events={events}
            onSelectAppointment={handleSelectAppointment}
          />
        )}
      </motion.div>

      <AppointmentDetailsModal
        appointment={selectedAppointment}
        open={Boolean(selectedAppointment)}
        onClose={closeAppointmentModal}
      />
    </>
  );
}
