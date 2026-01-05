import { WeekSummary } from '@/src/types/week';

/**
 * Generate a vibe/description for the week based on patterns
 * Simple placeholder implementation - can be enhanced later
 */
export function computeVibe(summary: WeekSummary): string {
  const { stats } = summary;
  const scheduledHours = stats.find(s => s.label === 'Scheduled Hours')?.value || 0;
  const freeHours = stats.find(s => s.label === 'Free Hours')?.value || 0;
  const meetingsCount = stats.find(s => s.label === 'Meetings')?.value || 0;

  if (scheduledHours > 50) {
    return 'A packed schedule with lots happening';
  }

  if (meetingsCount > 15) {
    return 'Lots of collaboration and connection';
  }

  if (freeHours > 80) {
    return 'Plenty of space for spontaneity';
  }

  return 'A week like any other, uniquely yours';
}

