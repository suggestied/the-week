import type { ScheduledBlock } from '@/store/schemas/calendar';

/**
 * Calculate non-overlapping screen time (screen time that doesn't overlap with scheduled blocks)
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

  // Simple heuristic: assume screen time overlaps proportionally with scheduled time
  // If you have 8 hours scheduled and 6 hours screen time, and the day is 16 hours awake,
  // the overlap probability is roughly: scheduled / awake_time
  const awakeMinutes = 16 * 60; // 16 hours awake (excluding sleep)
  const overlapRatio = Math.min(scheduledMinutes / awakeMinutes, 1); // Cap at 1

  // Calculate non-overlapping screen time
  // Screen time that overlaps with scheduled is not "free" screen time
  const overlappingScreenTime = screenTimeMinutes * overlapRatio;
  const nonOverlappingScreenTime = screenTimeMinutes - overlappingScreenTime;

  return Math.max(0, Math.round(nonOverlappingScreenTime));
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

