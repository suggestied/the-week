import { WeekSummary } from '@/src/types/week';

/**
 * Calculate what percentile this week ranks in compared to all previous weeks
 * Returns a percentage (0-100) representing how this week compares
 */
export function computeComparisonPercentile(
  currentWeek: WeekSummary,
  allWeeks: WeekSummary[]
): {
  scheduledPercentile: number;
  meetingsPercentile: number;
  stepsPercentile: number;
  overallPercentile: number;
} {
  if (allWeeks.length === 0) {
    return {
      scheduledPercentile: 50,
      meetingsPercentile: 50,
      stepsPercentile: 50,
      overallPercentile: 50,
    };
  }

  const currentScheduled = currentWeek.stats.find(s => s.label === 'Scheduled')?.value || 0;
  const currentMeetings = currentWeek.stats.find(s => s.label === 'Meetings')?.value || 0;
  const currentSteps = currentWeek.stats.find(s => s.label === 'Steps')?.value || 0;

  const scheduledValues = allWeeks.map(w => w.stats.find(s => s.label === 'Scheduled')?.value || 0);
  const meetingsValues = allWeeks.map(w => w.stats.find(s => s.label === 'Meetings')?.value || 0);
  const stepsValues = allWeeks.map(w => w.stats.find(s => s.label === 'Steps')?.value || 0);

  // Calculate percentile for each stat
  const scheduledPercentile = calculatePercentile(currentScheduled, scheduledValues);
  const meetingsPercentile = calculatePercentile(currentMeetings, meetingsValues);
  const stepsPercentile = calculatePercentile(currentSteps, stepsValues);

  // Overall percentile is average
  const overallPercentile = Math.round(
    (scheduledPercentile + meetingsPercentile + stepsPercentile) / 3
  );

  return {
    scheduledPercentile: Math.round(scheduledPercentile),
    meetingsPercentile: Math.round(meetingsPercentile),
    stepsPercentile: Math.round(stepsPercentile),
    overallPercentile,
  };
}

function calculatePercentile(value: number, values: number[]): number {
  if (values.length === 0) return 50;
  
  const sorted = [...values].sort((a, b) => a - b);
  const below = sorted.filter(v => v < value).length;
  const equal = sorted.filter(v => v === value).length;
  
  // Percentile = (count below + 0.5 * count equal) / total * 100
  return ((below + 0.5 * equal) / sorted.length) * 100;
}

