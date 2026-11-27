import { z } from 'zod';
import { SUBSCRIPTION_PLANS, BILLING_INTERVALS } from '@/constants/billing';

export const checkoutSchema = z.object({
  plan: z.enum(SUBSCRIPTION_PLANS),
  interval: z.enum(BILLING_INTERVALS),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const updateSubscriptionSchema = z.object({
  plan: z.enum(SUBSCRIPTION_PLANS).optional(),
  interval: z.enum(BILLING_INTERVALS).optional(),
  trialMinutes: z.number().int().positive().optional(),
});

export type UpdateSubscriptionInput = z.infer<typeof updateSubscriptionSchema>;

export const cancelSubscriptionSchema = z.object({
  immediate: z.boolean().optional().default(false),
});

export type CancelSubscriptionInput = z.infer<typeof cancelSubscriptionSchema>;


export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  clinicName: z.string().min(2, 'Clinic name must be at least 2 characters'),
});

export const documentUploadSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
});

export const appointmentSchema = z.object({
  patientName: z.string().min(1, 'Patient name is required'),
  patientPhone: z.string().min(10, 'Invalid phone number'),
  date: z.string().datetime(),
  duration: z.number().min(15).max(120),
});
