import { WeekSummary } from '@/src/types/week';

/**
 * Generate a title for the week based on patterns in the data
 * Simple placeholder implementation - can be enhanced later
 */
export function computeTitle(summary: WeekSummary): string {
  const { stats } = summary;
  const scheduledHours = stats.find(s => s.label === 'Scheduled Hours')?.value || 0;
  const freeHours = stats.find(s => s.label === 'Free Hours')?.value || 0;
  const meetingsCount = stats.find(s => s.label === 'Meetings')?.value || 0;

  // High scheduled hours, low meetings = focus
  if (scheduledHours > 40 && meetingsCount < 10) {
    return 'Your Focused Week';
  }

  // Balanced scheduled/free time
  if (scheduledHours >= 30 && scheduledHours <= 50 && freeHours >= 30) {
    return 'The Balanced One';
  }

  // High meetings
  if (meetingsCount > 20) {
    return 'The Meeting Marathon';
  }

  // Very free
  if (freeHours > 100) {
    return 'Your Free Week';
  }

  // Default
  return 'Your Week';
}

