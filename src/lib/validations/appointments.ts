import { z } from 'zod';

const dateOrTodaySchema = z
  .string()
  .trim()
  .refine(
    (val) => val.toLowerCase() === 'today' || /^\d{4}-\d{2}-\d{2}$/.test(val),
    'must be YYYY-MM-DD or "today"'
  );

export const appointmentsQuerySchema = z.object({
  skip: z.coerce.number().int().min(0).default(0),
  take: z.coerce.number().int().min(1).max(200).default(60),
  search: z.string().trim().max(200).optional(),
  status: z.enum(['all', 'scheduled', 'confirmed', 'completed', 'cancelled']).optional(),
  sortBy: z.enum(['patientName', 'reason', 'date', 'duration', 'createdAt']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
  date: dateOrTodaySchema.optional(),
  from: dateOrTodaySchema.optional(),
  to: dateOrTodaySchema.optional(),
});

export type AppointmentsQueryInput = z.infer<typeof appointmentsQuerySchema>;

export const appointmentIdParamSchema = z.object({
  appointmentId: z.string().trim().min(1, 'Appointment ID is required'),
});

export type AppointmentIdParamInput = z.infer<typeof appointmentIdParamSchema>;
