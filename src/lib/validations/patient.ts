import { z } from 'zod';

export const patientFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Full name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .regex(/^[\d\+\-\(\)\s]{7,25}$/, 'Please enter a valid phone number'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  dateOfBirth: z
    .string()
    .optional()
    .or(z.literal('')),
  address: z
    .string()
    .trim()
    .max(250, 'Address must be less than 250 characters')
    .optional()
    .or(z.literal('')),
  medicalNotes: z
    .string()
    .trim()
    .max(1500, 'Medical notes must be less than 1500 characters')
    .optional()
    .or(z.literal('')),
});

export type PatientFormInput = z.infer<typeof patientFormSchema>;

export const patientsQuerySchema = z.object({
  skip: z.coerce.number().int().min(0).default(0),
  take: z.coerce.number().int().min(1).max(200).default(60),
  search: z.string().trim().max(200).optional(),
  sortBy: z.enum(['name', 'phone', 'dateOfBirth', 'createdAt']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type PatientsQueryInput = z.infer<typeof patientsQuerySchema>;

export const patientIdParamSchema = z.object({
  patientId: z.string().trim().min(1, 'Patient ID is required'),
});

export type PatientIdParamInput = z.infer<typeof patientIdParamSchema>;
