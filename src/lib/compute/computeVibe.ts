import { WeekSummary } from '@/src/types/week';
import { WeekReplay } from '@/src/types/week';

/**
 * Generate neutral, factual statements about the week
 * Tone: observational, calm, no value judgments
 */
export function computeVibe(summary: WeekSummary, replay?: WeekReplay): string {
  const { stats } = summary;
  const scheduledHours = stats.find(s => s.label === 'Scheduled')?.value || 0;
  const meetingsCount = stats.find(s => s.label === 'Meetings')?.value || 0;
  const stepsCount = stats.find(s => s.label === 'Steps')?.value || 0;

  const parts: string[] = [];

  // State facts only - no adjectives, no judgments
  if (scheduledHours > 0) {
    parts.push(`${Math.round(scheduledHours)} hours scheduled`);
  }

  if (meetingsCount > 0) {
    parts.push(`${meetingsCount} meetings`);
  }

  if (stepsCount > 0) {
    parts.push(`${stepsCount}k steps`);
  }

  // Return factual statements, separated by periods
  if (parts.length > 0) {
    return parts.join('. ') + '.';
  }

  return '';
}
