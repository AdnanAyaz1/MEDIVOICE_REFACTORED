import { z } from 'zod';

export const createDocumentSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Title is required')
    .min(2, 'Title must be at least 2 characters')
    .max(150, 'Title cannot exceed 150 characters'),
  content: z
    .string()
    .trim()
    .min(1, 'Content is required')
    .min(10, 'Content must be at least 10 characters'),
  summary: z
    .string()
    .trim()
    .max(500, 'Summary cannot exceed 500 characters')
    .optional()
    .or(z.literal('')),
});

export type CreateDocumentInput = z.infer<typeof createDocumentSchema>;

export const uploadDocumentSchema = z.object({
  title: z
    .string()
    .trim()
    .max(150, 'Title cannot exceed 150 characters')
    .optional()
    .or(z.literal('')),
});

export type UploadDocumentInput = z.infer<typeof uploadDocumentSchema>;

export const documentsQuerySchema = z.object({
  skip: z.coerce.number().int().min(0).default(0),
  take: z.coerce.number().int().min(1).max(200).default(60),
  search: z.string().trim().max(200).optional(),
  status: z.enum(['all', 'ready', 'pending', 'processing', 'error']).optional(),
  sortBy: z.enum(['title', 'createdAt']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

export type DocumentsQueryInput = z.infer<typeof documentsQuerySchema>;

export const documentIdParamSchema = z.object({
  documentId: z.string().trim().min(1, 'Document ID is required'),
});
