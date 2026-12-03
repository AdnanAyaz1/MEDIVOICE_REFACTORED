import { z } from 'zod';

const isoDateSchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'must be YYYY-MM-DD');

export const appointmentsQuerySchema = z.object({
  skip: z.coerce.number().int().min(0).default(0),
  take: z.coerce.number().int().min(1).max(200).default(60),
  search: z.string().trim().max(200).optional(),
  status: z.enum(['all', 'scheduled', 'confirmed', 'completed', 'cancelled']).optional(),
  sortBy: z.enum(['patientName', 'reason', 'date', 'duration', 'createdAt']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
  date: isoDateSchema.optional(),
  from: isoDateSchema.optional(),
  to: isoDateSchema.optional(),
});

export type AppointmentsQueryInput = z.infer<typeof appointmentsQuerySchema>;

export const appointmentIdParamSchema = z.object({
  appointmentId: z.string().trim().min(1, 'Appointment ID is required'),
});

export type AppointmentIdParamInput = z.infer<typeof appointmentIdParamSchema>;

export const createAppointmentSchema = z.object({
  patientName: z.string().trim().min(2, 'Patient name is required').max(100),
  patientPhone: z
    .string()
    .trim()
    .regex(/^[\d\+\-\(\)\s]{7,25}$/, 'Please enter a valid phone number'),
  date: z.string().trim().datetime({ message: 'Appointment date must be a valid ISO datetime' }),
  duration: z.coerce.number().int().min(15).max(180).default(30),
  reason: z.string().trim().max(500).optional(),
  notes: z.string().trim().max(1500).optional(),
  patientId: z.string().trim().min(1).optional(),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;
