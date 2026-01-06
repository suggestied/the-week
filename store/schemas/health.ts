import { z } from 'zod';

export const sleepQualitySchema = z.enum(['poor', 'fair', 'good', 'excellent']);

export const heartRateSchema = z.object({
  resting: z.number().min(30).max(120).optional(),
  average: z.number().min(40).max(220).optional(),
}).optional();

export const sleepSchema = z.object({
  duration: z.number().min(0).max(24).optional(),
  quality: sleepQualitySchema.optional(),
}).optional();

export const healthDataSchema = z.object({
  id: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
  steps: z.number().int().min(0).optional(),
  activeMinutes: z.number().int().min(0).optional(),
  caloriesBurned: z.number().min(0).optional(),
  screenTimeMinutes: z.number().int().min(0).optional(), // Daily screen time in minutes
  commuteMinutes: z.number().int().min(0).optional(), // Daily commute/travel time in minutes
  heartRate: heartRateSchema,
  sleep: sleepSchema,
});

export type HealthData = z.infer<typeof healthDataSchema>;
export type SleepQuality = z.infer<typeof sleepQualitySchema>;

