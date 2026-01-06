import { z } from 'zod';

export const weekTitleSchema = z.enum([
  'Busy Week',
  'Late Nights',
  'Quiet Week',
  'Mostly Scheduled',
  'Pretty Balanced',
]);

export const highlightTypeSchema = z.enum([
  'mostScheduledDay',
  'longestFreeStretch',
  'bestSleepNight',
  'mostActiveDay',
]);

export const weekHighlightSchema = z.object({
  type: highlightTypeSchema,
  label: z.string(),
  value: z.string(),
  date: z.string().optional(),
});

export const weekSummarySchema = z.object({
  weekStart: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  weekEnd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  scheduledHours: z.number().min(0).max(168),
  freeHours: z.number().min(0).max(168),
  averageSleep: z.number().min(0).max(24).optional(),
  sleepRegularity: z.enum(['Stable', 'Irregular']).optional(),
  lateNights: z.number().int().min(0).optional(),
  totalSteps: z.number().int().min(0).optional(),
  activeDays: z.number().int().min(0).max(7).optional(),
});

export type WeekTitle = z.infer<typeof weekTitleSchema>;
export type HighlightType = z.infer<typeof highlightTypeSchema>;
export type WeekHighlight = z.infer<typeof weekHighlightSchema>;
export type WeekSummary = z.infer<typeof weekSummarySchema>;

