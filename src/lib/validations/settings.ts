import { z } from 'zod';

export const clinicSettingsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Clinic name is required')
    .min(2, 'Clinic name must be at least 2 characters')
    .max(100, 'Clinic name cannot exceed 100 characters'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  phone: z
    .string()
    .trim()
    .optional()
    .or(z.literal('')),
  address: z
    .string()
    .trim()
    .max(250, 'Address cannot exceed 250 characters')
    .optional()
    .or(z.literal('')),
  description: z
    .string()
    .trim()
    .max(500, 'Description cannot exceed 500 characters')
    .optional()
    .or(z.literal('')),
});

export type ClinicSettingsInput = z.infer<typeof clinicSettingsSchema>;
