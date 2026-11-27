import { z } from 'zod';

export const clinicOnboardingSchema = z.object({
  name: z
    .string()
    .min(2, 'Clinic name must be at least 2 characters')
    .max(100, 'Clinic name is too long'),
  email: z
    .string()
    .email('Please enter a valid clinic email')
    .optional()
    .or(z.literal('')),
  phone: z
    .string()
    .min(6, 'Phone number must be at least 6 digits')
    .optional()
    .or(z.literal('')),
  address: z
    .string()
    .max(200, 'Address is too long')
    .optional()
    .or(z.literal('')),
  description: z
    .string()
    .max(500, 'Description is too long')
    .optional()
    .or(z.literal('')),
});

export type ClinicOnboardingInput = z.infer<typeof clinicOnboardingSchema>;
