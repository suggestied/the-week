import type { WeekSummary, WeekTitle, WeekHighlight } from '@/store/schemas/week';
import type { HealthData } from '@/store/schemas/health';
import type { ScheduledBlock } from '@/store/schemas/calendar';

// Get Monday of the week for a given date
export function getWeekRange(date: Date): { start: Date; end: Date } {
  const monday = new Date(date);
  const day = monday.getDay();
  const diff = monday.getDate() - day + (day === 0 ? -6 : 1);
  monday.setDate(diff);
  monday.setHours(0, 0, 0, 0);

  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  return { start: monday, end: sunday };
}

// Format week range as "Mon-Sun" or "Jan 1-7"
export function formatWeekRange(start: Date, end: Date): string {
  const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // If same month, show "Mon-Sun" or "Jan 1-7"
  if (start.getMonth() === end.getMonth()) {
    return `${dayNames[start.getDay()]}-${dayNames[end.getDay()]}`;
  }

  return `${monthNames[start.getMonth()]} ${start.getDate()}-${end.getDate()}`;
}

// Calculate total scheduled hours from blocks
export function calculateScheduledHours(blocks: ScheduledBlock[]): number {
  return blocks.reduce((total, block) => {
    const [startHour, startMin] = block.startTime.split(':').map(Number);
    const [endHour, endMin] = block.endTime.split(':').map(Number);
    const startMinutes = startHour * 60 + startMin;
    const endMinutes = endHour * 60 + endMin;
    return total + (endMinutes - startMinutes) / 60;
  }, 0);
}

// Calculate free hours (168 - scheduled)
export function calculateFreeHours(scheduledHours: number): number {
  return Math.max(0, 168 - scheduledHours);
}

// Format sleep duration as "6h 50m"
export function formatSleepDuration(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}h ${m}m`;
}

// Determine sleep regularity (Stable or Irregular)
export function calculateSleepRegularity(sleepData: (number | undefined)[]): 'Stable' | 'Irregular' {
  const validData = sleepData.filter((d): d is number => d !== undefined);
  if (validData.length < 3) return 'Irregular';

  const avg = validData.reduce((sum, d) => sum + d, 0) / validData.length;
  const variance = validData.reduce((sum, d) => sum + Math.pow(d - avg, 2), 0) / validData.length;
  const stdDev = Math.sqrt(variance);

  // If standard deviation > 1.5 hours, consider irregular
  return stdDev > 1.5 ? 'Irregular' : 'Stable';
}

// Count active days (steps > threshold, default 5000)
export function countActiveDays(
  healthData: HealthData[],
  threshold: number = 5000
): number {
  return healthData.filter((d) => (d.steps ?? 0) > threshold).length;
}

// Count late nights (sleep start after 11 PM, estimated from duration)
// For mock data, we'll use a simple heuristic: sleep < 7 hours suggests late night
export function countLateNights(healthData: HealthData[]): number {
  return healthData.filter((d) => (d.sleep?.duration ?? 0) < 6.5).length;
}

// Generate week title based on summary data
export function generateWeekTitle(summary: WeekSummary): WeekTitle {
  const { scheduledHours, averageSleep, freeHours } = summary;

  // Busy Week: > 50 hours scheduled
  if (scheduledHours > 50) {
    return 'Busy Week';
  }

  // Late Nights: average sleep < 6.5 hours
  if (averageSleep && averageSleep < 6.5) {
    return 'Late Nights';
  }

  // Quiet Week: < 20 hours scheduled
  if (scheduledHours < 20) {
    return 'Quiet Week';
  }

  // Mostly Scheduled: 30-50 hours with low variance (would need day-by-day data)
  // For now, if between 30-50, assume mostly scheduled
  if (scheduledHours >= 30 && scheduledHours <= 50) {
    return 'Mostly Scheduled';
  }

  // Default: Pretty Balanced
  return 'Pretty Balanced';
}

// Select best highlight from available options
export function selectBestHighlight(
  summary: WeekSummary,
  healthData: HealthData[],
  scheduledBlocks: ScheduledBlock[]
): WeekHighlight {
  const highlights: Array<{ type: WeekHighlight['type']; score: number; data: any }> = [];

  // 1. Most scheduled day
  const dayHours: Record<string, number> = {};
  scheduledBlocks.forEach((block) => {
    const hours = calculateScheduledHours([block]);
    dayHours[block.date] = (dayHours[block.date] || 0) + hours;
  });
  const mostScheduledDay = Object.entries(dayHours).reduce((max, [date, hours]) => {
    return hours > max.hours ? { date, hours } : max;
  }, { date: '', hours: 0 });

  if (mostScheduledDay.date) {
    const date = new Date(mostScheduledDay.date);
    const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
    highlights.push({
      type: 'mostScheduledDay',
      score: mostScheduledDay.hours,
      data: { label: `Most scheduled day: ${dayName}`, value: `${Math.round(mostScheduledDay.hours)}h`, date: mostScheduledDay.date },
    });
  }

  // 2. Best sleep night (longest sleep)
  const sleepData = healthData
    .map((d) => ({ date: d.date, duration: d.sleep?.duration }))
    .filter((d): d is { date: string; duration: number } => d.duration !== undefined);
  if (sleepData.length > 0) {
    const bestSleep = sleepData.reduce((max, d) => (d.duration > max.duration ? d : max));
    const date = new Date(bestSleep.date);
    const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
    highlights.push({
      type: 'bestSleepNight',
      score: bestSleep.duration,
      data: { label: `Best sleep night: ${dayName}`, value: formatSleepDuration(bestSleep.duration), date: bestSleep.date },
    });
  }

  // 3. Most active day (most steps)
  const stepsData = healthData
    .map((d) => ({ date: d.date, steps: d.steps }))
    .filter((d): d is { date: string; steps: number } => d.steps !== undefined);
  if (stepsData.length > 0) {
    const mostActive = stepsData.reduce((max, d) => (d.steps > max.steps ? d : max));
    const date = new Date(mostActive.date);
    const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
    highlights.push({
      type: 'mostActiveDay',
      score: mostActive.steps,
      data: { label: `Most active day: ${dayName}`, value: `${mostActive.steps.toLocaleString()} steps`, date: mostActive.date },
    });
  }

  // 4. Longest free stretch (simplified: day with least scheduled hours)
  const freeDayHours = Object.entries(dayHours).map(([date, hours]) => ({ date, freeHours: 24 - hours }));
  if (freeDayHours.length > 0) {
    const longestFree = freeDayHours.reduce((max, d) => (d.freeHours > max.freeHours ? d : max));
    const date = new Date(longestFree.date);
    const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
    highlights.push({
      type: 'longestFreeStretch',
      score: longestFree.freeHours,
      data: { label: `Longest free stretch: ${dayName}`, value: `${Math.round(longestFree.freeHours)}h free`, date: longestFree.date },
    });
  }

  // Select highlight with highest score
  if (highlights.length === 0) {
    // Fallback
    return {
      type: 'mostScheduledDay',
      label: 'No highlight available',
      value: '-',
    };
  }

  const best = highlights.reduce((max, h) => (h.score > max.score ? h : max));
  return {
    type: best.type,
    label: best.data.label,
    value: best.data.value,
    date: best.data.date,
  };
}

// Format date as YYYY-MM-DD
function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

// Get all unique week starts from calendar and health data
// This function should be called with store data passed in
export function getAllAvailableWeekStarts(
  scheduledBlocks: ScheduledBlock[],
  healthData: HealthData[]
): string[] {
  const weekStarts = new Set<string>();

  // Extract dates from scheduled blocks
  scheduledBlocks.forEach((block) => {
    const date = new Date(block.date);
    const { start } = getWeekRange(date);
    weekStarts.add(formatDate(start));
  });

  // Extract dates from health data
  healthData.forEach((item) => {
    const date = new Date(item.date);
    const { start } = getWeekRange(date);
    weekStarts.add(formatDate(start));
  });

  // Convert to array and sort newest first
  return Array.from(weekStarts).sort((a, b) => {
    return new Date(b).getTime() - new Date(a).getTime();
  });
}

