import { WeekSummary } from '@/src/types/week';
import { WeekReplay } from '@/src/types/week';

/**
 * Generate a neutral, observational title for the week
 * Tone: factual, calm, like a sports broadcast recap
 */
export function computeTitle(summary: WeekSummary, replay?: WeekReplay): string {
  // Default: Week Complete
  // Keep it simple and factual - no motivational language
  return 'Week Complete';
}
