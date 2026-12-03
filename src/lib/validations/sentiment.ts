import { z } from 'zod';

export const sentimentAnalysisSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, 'Please provide some text.')
    .max(5000, 'Text cannot exceed 5000 characters.'),
});

export type SentimentAnalysisInput = z.infer<typeof sentimentAnalysisSchema>;
