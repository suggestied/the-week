import React from 'react';
import { calculateWeeklyNonOverlappingScreenTime } from '@/lib/utils/time-overlap';
import {
  calculateScheduledHours,
  generateWeekTitle,
} from '@/lib/utils/week';
import { useCalendarStore } from '@/store/calendarStore';
import { useHealthStore } from '@/store/healthStore';
import { Card } from '../card';
import { TimeCard } from './time-card';
import { WeekHeader } from './week-header';
import { Stack } from '../stack';

export interface WeekHistoryCardProps {
  weekStart: string;
  onPress: () => void;
}

export function WeekHistoryCard({ weekStart, onPress }: WeekHistoryCardProps) {
  // Get all data from stores
  const allScheduledBlocks = useCalendarStore((state) => state.scheduledBlocks);
  const allHealthData = useHealthStore((state) => state.healthData);

  // Calculate week range
  const start = new Date(weekStart);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);

  // Filter data for this week
  const weekBlocks = allScheduledBlocks.filter((block) => {
    const blockDate = new Date(block.date);
    return blockDate >= start && blockDate < end;
  });

  const scheduledHours = calculateScheduledHours(weekBlocks);

  const healthData = allHealthData.filter((item) => {
    const itemDate = new Date(item.date);
    return itemDate >= start && itemDate < end;
  });

  // Calculate totals for TimeCard
  const sleepData = healthData
    .map((d) => d.sleep?.duration)
    .filter((d): d is number => d !== undefined);
  const averageSleep =
    sleepData.length > 0
      ? sleepData.reduce((sum, d) => sum + d, 0) / sleepData.length
      : undefined;
  
  const totalSleepHours = averageSleep ? averageSleep * 7 : 0;

  const activeMinutesData = healthData
    .map((d) => d.activeMinutes)
    .filter((m): m is number => m !== undefined);
  const totalActiveMinutes = activeMinutesData.reduce((sum, m) => sum + m, 0);
  const totalMoveHours = totalActiveMinutes / 60;

  const totalScreenTimeMinutes = calculateWeeklyNonOverlappingScreenTime(
    healthData,
    weekBlocks
  );
  const totalScreenTimeHours = totalScreenTimeMinutes / 60;

  const commuteMinutesData = healthData
    .map((d) => d.commuteMinutes)
    .filter((c): c is number => c !== undefined);
  const totalCommuteMinutes = commuteMinutesData.reduce((sum, c) => sum + c, 0);
  const totalCommuteHours = totalCommuteMinutes / 60;
  
  const freeHours = Math.max(0, 168 - scheduledHours - totalSleepHours - totalMoveHours - totalScreenTimeHours - totalCommuteHours);

  // Calculate week summary for title
  const endDate = new Date(start);
  endDate.setDate(endDate.getDate() + 6);

  const weekSummary = {
    weekStart,
    weekEnd: endDate.toISOString().split('T')[0],
    scheduledHours,
    freeHours,
    averageSleep,
    totalSteps: undefined,
    activeDays: 0,
  };

  const weekTitle = generateWeekTitle(weekSummary);
  const hasData = scheduledHours > 0 || totalSleepHours > 0 || totalMoveHours > 0 || totalScreenTimeHours > 0 || totalCommuteHours > 0;

  return (
    <Card variant="pressable" onPress={onPress}>
      <Stack gap={12}>
        <WeekHeader
          title={weekTitle}
          weekStart={weekSummary.weekStart}
          weekEnd={weekSummary.weekEnd}
        />
        <TimeCard
          scheduledHours={scheduledHours}
          sleepHours={totalSleepHours}
          moveHours={totalMoveHours}
          screenTimeHours={totalScreenTimeHours}
          commuteHours={totalCommuteHours}
          freeHours={freeHours}
          hasData={hasData}
          compact={true}
        />
      </Stack>
    </Card>
  );
}

