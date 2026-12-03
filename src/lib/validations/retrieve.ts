import { z } from 'zod';

export const retrieveQuerySchema = z.object({
  question: z.string().trim().min(1, 'A valid question is required.'),
  topK: z.number().int().min(1).max(20).default(5),
});

export type RetrieveQueryInput = z.infer<typeof retrieveQuerySchema>;
