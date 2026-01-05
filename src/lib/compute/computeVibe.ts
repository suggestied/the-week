import { WeekSummary } from '@/src/types/week';
import { WeekReplay } from '@/src/types/week';
import { computeInsights } from './computeInsights';

/**
 * Generate an engaging, shareable vibe/description for the week based on patterns and insights
 */
export function computeVibe(summary: WeekSummary, replay?: WeekReplay): string {
  const { stats } = summary;
  const scheduledHours = stats.find(s => s.label === 'Scheduled')?.value || 0;
  const freeHours = stats.find(s => s.label === 'Free')?.value || 0;
  const meetingsCount = stats.find(s => s.label === 'Meetings')?.value || 0;
  const stepsCount = stats.find(s => s.label === 'Steps')?.value || 0;

  let insights: ReturnType<typeof computeInsights> | null = null;
  if (replay) {
    insights = computeInsights(replay);
  }

  // Build vibe with insights - more engaging and shareable
  const parts: string[] = [];

  // Schedule intensity - more dramatic
  if (scheduledHours > 60) {
    parts.push('An absolutely packed schedule');
  } else if (scheduledHours > 50) {
    parts.push('A powerhouse week');
  } else if (scheduledHours > 40) {
    parts.push('A busy, productive week');
  } else if (freeHours > 100) {
    parts.push('A relaxed, spacious week');
  } else if (freeHours > 80) {
    parts.push('Plenty of breathing room');
  }

  // Meeting patterns - more engaging
  if (meetingsCount > 25) {
    parts.push('with maximum collaboration');
  } else if (meetingsCount > 18) {
    parts.push('with lots of connection');
  } else if (meetingsCount > 12) {
    parts.push('with meaningful interactions');
  } else if (meetingsCount < 8 && scheduledHours > 35) {
    parts.push('with deep, focused work');
  } else if (meetingsCount < 5) {
    parts.push('with minimal distractions');
  }

  // Activity level - more impressive
  if (stepsCount > 50) {
    parts.push('and incredible movement');
  } else if (stepsCount > 40) {
    parts.push('and impressive activity');
  } else if (stepsCount > 30) {
    parts.push('with strong activity levels');
  } else if (stepsCount > 20) {
    parts.push('with steady movement');
  }

  // Insights - make them more shareable
  if (insights) {
    if (insights.busiestDay && insights.totalEvents > 25) {
      parts.push(`(${insights.busiestDay} was absolutely wild)`);
    } else if (insights.busiestDay && insights.totalEvents > 18) {
      parts.push(`(${insights.busiestDay} was the busiest)`);
    }
    
    if (insights.mostActiveHour && parts.length < 3) {
      parts.push(`Peak productivity at ${insights.mostActiveHour}`);
    }

    if (insights.longestDay > 12 && parts.length < 4) {
      parts.push(`One day hit ${Math.round(insights.longestDay)} hours`);
    }
  }

  // Combine or fallback - make default more engaging
  if (parts.length > 0) {
    return parts.join(', ') + '.';
  }

  return 'A week uniquely yours, ready to be shared.';
}
