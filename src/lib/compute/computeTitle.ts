import { WeekSummary } from '@/src/types/week';
import { WeekReplay } from '@/src/types/week';
import { computeInsights } from './computeInsights';

/**
 * Generate an engaging, shareable title for the week based on patterns and insights
 */
export function computeTitle(summary: WeekSummary, replay?: WeekReplay): string {
  const { stats } = summary;
  const scheduledHours = stats.find(s => s.label === 'Scheduled')?.value || 0;
  const freeHours = stats.find(s => s.label === 'Free')?.value || 0;
  const meetingsCount = stats.find(s => s.label === 'Meetings')?.value || 0;
  const stepsCount = stats.find(s => s.label === 'Steps')?.value || 0;

  let insights: ReturnType<typeof computeInsights> | null = null;
  if (replay) {
    insights = computeInsights(replay);
  }

  // Very high activity + high steps = ultra productive
  if (scheduledHours > 50 && stepsCount > 45) {
    return 'The Unstoppable Week';
  }

  // High activity + high steps = productive
  if (scheduledHours > 45 && stepsCount > 40) {
    return 'The Power Week';
  }

  // High scheduled hours, low meetings = deep focus
  if (scheduledHours > 45 && meetingsCount < 8) {
    return 'The Deep Focus Week';
  }

  if (scheduledHours > 40 && meetingsCount < 10) {
    return 'Your Focused Week';
  }

  // Extremely high meetings
  if (meetingsCount > 30) {
    return 'The Network Master';
  }

  // Very high meetings
  if (meetingsCount > 25) {
    return 'The Connection Marathon';
  }

  // High meetings but balanced
  if (meetingsCount > 18 && scheduledHours < 50) {
    return 'The Collaborative Week';
  }

  // Perfect balance
  if (scheduledHours >= 35 && scheduledHours <= 50 && freeHours >= 40 && meetingsCount < 15) {
    return 'The Perfect Balance';
  }

  // Balanced scheduled/free time
  if (scheduledHours >= 30 && scheduledHours <= 50 && freeHours >= 35) {
    return 'The Balanced One';
  }

  // Very free with high activity
  if (freeHours > 100 && stepsCount > 40) {
    return 'The Free & Active Week';
  }

  // Very free with activity
  if (freeHours > 100 && stepsCount > 30) {
    return 'Your Free & Active Week';
  }

  // Very free
  if (freeHours > 110) {
    return 'The Freedom Week';
  }

  // Extremely high steps
  if (stepsCount > 50 && scheduledHours < 40) {
    return 'The Movement Master';
  }

  // High steps, lower scheduled = active lifestyle
  if (stepsCount > 45 && scheduledHours < 35) {
    return 'The Active Week';
  }

  // Peak activity day insights
  if (insights?.peakActivityDay) {
    if (insights.longestDay > 12) {
      return `The ${insights.peakActivityDay} Dominance`;
    }
    if (insights.longestDay > 10) {
      return `The ${insights.peakActivityDay} Peak`;
    }
  }

  // Low activity - chill week
  if (scheduledHours < 25 && freeHours > 100) {
    return 'The Chill Week';
  }

  // Default
  return 'Your Week';
}
