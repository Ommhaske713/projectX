export * from './userSchema';
export * from './medicalSchema';
import { z } from 'zod';


export const ObjectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format');
export const PaginationSchema = z.object({
  page: z.number().positive().default(1),
  limit: z.number().positive().max(100).default(20),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc')
});

export const DateRangeSchema = z.object({
  startDate: z.date().optional(),
  endDate: z.date().optional()
}).refine(data => {
  if (data.startDate && data.endDate) {
    return data.startDate <= data.endDate;
  }
  return true;
}, {
  message: 'Start date must be before or equal to end date'
});

export const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) => z.object({
  success: z.boolean(),
  message: z.string(),
  data: dataSchema.optional(),
  error: z.string().optional(),
  timestamp: z.date().default(() => new Date())
});

export const ApiErrorSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  error: z.string(),
  statusCode: z.number(),
  timestamp: z.date().default(() => new Date())
});

export type PaginationQuery = z.infer<typeof PaginationSchema>;
export type DateRangeQuery = z.infer<typeof DateRangeSchema>;
export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  timestamp: Date;
};
export type ApiError = z.infer<typeof ApiErrorSchema>;
