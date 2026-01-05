import { WeekSummary, ComparisonBaseline } from '@/src/types/week';

/**
 * Compute average stats from last 4 weeks (or available weeks if fewer than 4)
 */
export function computeComparisonBaseline(weeks: WeekSummary[]): ComparisonBaseline {
  if (weeks.length === 0) {
    return {
      scheduledHours: 0,
      freeHours: 168,
      meetingsCount: 0,
      stepsCount: 0,
    };
  }

  // Take last 4 weeks (or all if fewer)
  const recentWeeks = weeks.slice(-4);

  const totals = recentWeeks.reduce(
    (acc, week) => {
      const scheduledHours = week.stats.find(s => s.label === 'Scheduled Hours')?.value || 0;
      const freeHours = week.stats.find(s => s.label === 'Free Hours')?.value || 0;
      const meetingsCount = week.stats.find(s => s.label === 'Meetings')?.value || 0;
      const stepsCount = week.stats.find(s => s.label === 'Steps')?.value || 0;

      return {
        scheduledHours: acc.scheduledHours + scheduledHours,
        freeHours: acc.freeHours + freeHours,
        meetingsCount: acc.meetingsCount + meetingsCount,
        stepsCount: acc.stepsCount + stepsCount,
      };
    },
    { scheduledHours: 0, freeHours: 0, meetingsCount: 0, stepsCount: 0 }
  );

  const count = recentWeeks.length;

  return {
    scheduledHours: totals.scheduledHours / count,
    freeHours: totals.freeHours / count,
    meetingsCount: totals.meetingsCount / count,
    stepsCount: totals.stepsCount / count,
  };
}

