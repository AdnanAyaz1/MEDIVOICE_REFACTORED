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

export const callMessageSchema = z.object({
  sender: z.enum(['agent', 'caller']),
  text: z.string().trim().min(1),
  timestamp: z.number().optional(),
});

export type CallMessageInput = z.infer<typeof callMessageSchema>;

export const createCallSchema = z.object({
  patientPhone: z.string().trim().min(1).max(40).default('Web Portal'),
  patientName: z.string().trim().min(1).max(120).optional(),
  duration: z.coerce.number().int().min(0).default(0),
  outcome: z.enum(['completed', 'transferred', 'missed', 'failed']).default('completed'),
  sentiment: z.enum(['positive', 'neutral', 'negative']).optional(),
  summary: z.string().trim().max(5000).optional(),
  transcript: z.string().trim().max(50000).optional(),
  messages: z.array(callMessageSchema).optional(),
});

export type CreateCallInput = z.infer<typeof createCallSchema>;

export const callChatSchema = z.object({
  message: z.string().trim().min(1, 'Please enter a message').max(2000),
});

export type CallChatInput = z.infer<typeof callChatSchema>;
