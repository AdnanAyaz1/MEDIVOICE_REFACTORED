import { z } from 'zod';

export const appointmentsQuerySchema = z.object({
  skip: z.coerce.number().int().min(0).default(0),
  take: z.coerce.number().int().min(1).max(200).default(60),
  search: z.string().trim().max(200).optional(),
  status: z.enum(['all', 'scheduled', 'confirmed', 'completed', 'cancelled']).optional(),
  sortBy: z.enum(['patientName', 'reason', 'date', 'duration', 'createdAt']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type AppointmentsQueryInput = z.infer<typeof appointmentsQuerySchema>;

export const appointmentIdParamSchema = z.object({
  appointmentId: z.string().trim().min(1, 'Appointment ID is required'),
});

export type AppointmentIdParamInput = z.infer<typeof appointmentIdParamSchema>;
