import { z } from 'zod';

export const createCarSchema = z.object({
  user_id: z.string().trim().min(1, 'User id is required'),
  brand: z.string().trim().min(1, 'Brand is required'),
  model: z.string().trim().min(1, 'Model is required'),
  year: z.number().int().min(1, 'year is required'),
  color: z.string().trim().min(1, 'Color is required'),
  mileage: z.number().int().nonnegative('Mileage cannot be negative'),
  estimated_value: z.number().positive('Estimated value must be greater than 0'),
  description: z.string().trim(),
  history: z.string().trim(),
  status: z.string().trim().min(1).default('AVAILABLE'),
});

export type CreateCarInput = z.infer<typeof createCarSchema>;

export const updateCarSchema = createCarSchema.partial();

export type UpdateCarInput = z.infer<typeof updateCarSchema>;

export const updateCarStatusSchema = z.object({
  status: z.string().trim().min(1, 'Status is required'),
});

export type UpdateCarStatusInput = z.infer<typeof updateCarStatusSchema>;
