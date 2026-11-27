import { z } from 'zod';

export const callsQuerySchema = z.object({
  skip: z.coerce.number().int().min(0).default(0),
  take: z.coerce.number().int().min(1).max(200).default(60),
  search: z.string().trim().max(200).optional(),
  outcome: z.enum(['all', 'completed', 'transferred', 'missed', 'failed']).optional(),
  sentiment: z.enum(['all', 'positive', 'neutral', 'negative']).optional(),
  sortBy: z.enum(['patientName', 'summary', 'duration', 'createdAt']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type CallsQueryInput = z.infer<typeof callsQuerySchema>;

export const callIdParamSchema = z.object({
  callId: z.string().trim().min(1, 'Call ID is required'),
});

export type CallIdParamInput = z.infer<typeof callIdParamSchema>;
