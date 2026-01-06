import type { ScheduledBlock } from '@/store/schemas/calendar';

/**
 * Calculate non-overlapping screen time (screen time that doesn't overlap with scheduled blocks)
 * This calculates "free" screen time - screen time outside of scheduled work/meetings
 */
export function calculateNonOverlappingScreenTime(
  screenTimeMinutes: number,
  scheduledBlocks: ScheduledBlock[],
  date: string
): number {
  if (screenTimeMinutes === 0) return 0;

  // Get scheduled blocks for this date
  const dayBlocks = scheduledBlocks.filter((block) => block.date === date);

  if (dayBlocks.length === 0) {
    // No scheduled blocks, all screen time is "free" screen time
    return screenTimeMinutes;
  }

  // Calculate total scheduled hours for the day
  const scheduledMinutes = dayBlocks.reduce((total, block) => {
    const [startHour, startMin] = block.startTime.split(':').map(Number);
    const [endHour, endMin] = block.endTime.split(':').map(Number);
    const startMinutes = startHour * 60 + startMin;
    const endMinutes = endHour * 60 + endMin;
    return total + (endMinutes - startMinutes);
  }, 0);

  // More realistic heuristic: screen time can happen during scheduled time too
  // (people check phones during meetings), but we only count "free" screen time
  // Assume only 30-50% of screen time during scheduled hours is "free" screen time
  // The rest is incidental phone use during work
  const awakeMinutes = 16 * 60; // 16 hours awake (excluding sleep)
  const overlapRatio = Math.min(scheduledMinutes / awakeMinutes, 0.7); // Cap at 70% overlap
  
  // Screen time that happens during scheduled hours
  const overlappingScreenTime = screenTimeMinutes * overlapRatio;
  
  // Of that overlapping time, only count 40% as "free" screen time (people do check phones during work)
  const freeOverlappingScreenTime = overlappingScreenTime * 0.4;
  
  // Screen time outside scheduled hours is all "free"
  const nonOverlappingScreenTime = screenTimeMinutes - overlappingScreenTime;
  
  // Total "free" screen time
  const totalFreeScreenTime = nonOverlappingScreenTime + freeOverlappingScreenTime;

  return Math.max(0, Math.round(totalFreeScreenTime));
}

/**
 * Calculate total non-overlapping screen time for a week
 */
export function calculateWeeklyNonOverlappingScreenTime(
  healthData: Array<{ date: string; screenTimeMinutes?: number }>,
  scheduledBlocks: ScheduledBlock[]
): number {
  let totalMinutes = 0;

  for (const day of healthData) {
    if (day.screenTimeMinutes) {
      const nonOverlapping = calculateNonOverlappingScreenTime(
        day.screenTimeMinutes,
        scheduledBlocks,
        day.date
      );
      totalMinutes += nonOverlapping;
    }
  }

  return totalMinutes;
}

