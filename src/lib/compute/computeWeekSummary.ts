import { WeekSummary, StatCard, DeltaType, WeekReplay } from '@/src/types/week';
import { computeComparisonBaseline } from './computeComparisonBaseline';
import { computeTitle } from './computeTitle';
import { computeVibe } from './computeVibe';

/**
 * Compute delta type from value comparison
 */
function getDeltaType(current: number, baseline: number): DeltaType {
  const diff = current - baseline;
  const threshold = 0.01; // Small threshold to avoid floating point issues
  if (Math.abs(diff) < threshold) return 'neutral';
  return diff > 0 ? 'increase' : 'decrease';
}

/**
 * Compute week summary from raw replay data
 */
export function computeWeekSummary(
  replay: WeekReplay,
  allWeeks: WeekSummary[]
): WeekSummary {
  const weekStart = replay.weekStart;

  // Calculate stats from replay events
  let scheduledHours = 0;
  let meetingsCount = 0;
  let stepsCount = 0;

  replay.days.forEach((day) => {
    day.events.forEach((event) => {
      if (event.type === 'calendar') {
        // Assume calendar events have duration in metadata
        const duration = (event.metadata?.duration as number) || 0.5; // Default 0.5 hours
        scheduledHours += duration;
        if (event.title.toLowerCase().includes('meeting') || 
            event.title.toLowerCase().includes('call')) {
          meetingsCount += 1;
        }
      } else if (event.type === 'health') {
        // Sum steps from health events
        if (event.metadata?.steps) {
          stepsCount += (event.metadata.steps as number);
        }
      }
    });
  });

  const freeHours = 168 - scheduledHours;

  // Create stat cards
  const baseline = computeComparisonBaseline(allWeeks);

  const scheduledDelta = scheduledHours - baseline.scheduledHours;
  const freeDelta = freeHours - baseline.freeHours;
  const meetingsDelta = meetingsCount - baseline.meetingsCount;
  const stepsDelta = stepsCount - baseline.stepsCount;

  const stats: StatCard[] = [
    {
      label: 'Scheduled',
      value: Math.round(scheduledHours * 10) / 10,
      unit: 'h',
      delta: Math.abs(scheduledDelta) > 0.1 ? Math.round(scheduledDelta * 10) / 10 : undefined,
      deltaType: getDeltaType(scheduledHours, baseline.scheduledHours),
    },
    {
      label: 'Free',
      value: Math.round(freeHours * 10) / 10,
      unit: 'h',
      delta: Math.abs(freeDelta) > 0.1 ? Math.round(freeDelta * 10) / 10 : undefined,
      deltaType: getDeltaType(freeHours, baseline.freeHours),
    },
    {
      label: 'Meetings',
      value: meetingsCount,
      unit: '',
      delta: Math.abs(meetingsDelta) > 0.1 ? Math.round(meetingsDelta) : undefined,
      deltaType: getDeltaType(meetingsCount, baseline.meetingsCount),
    },
    {
      label: 'Steps',
      value: Math.round(stepsCount / 1000), // Show in thousands
      unit: 'k',
      delta: Math.abs(stepsDelta) > 1000 ? Math.round(stepsDelta / 1000) : undefined,
      deltaType: getDeltaType(stepsCount, baseline.stepsCount),
    },
  ];

  // Create temporary summary for title/vibe computation
  const tempSummary: WeekSummary = {
    weekStart,
    title: '',
    vibe: '',
    stats,
    comparisonBaseline: baseline,
  };

  const title = computeTitle(tempSummary, replay);
  const vibe = computeVibe(tempSummary, replay);

  return {
    weekStart,
    title,
    vibe,
    stats,
    comparisonBaseline: baseline,
  };
}

