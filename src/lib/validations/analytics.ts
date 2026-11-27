import { z } from 'zod';

export const analyticsQuerySchema = z.object({
  days: z.coerce.number().int().min(7).max(90).default(14),
});

export type AnalyticsQueryInput = z.infer<typeof analyticsQuerySchema>;
