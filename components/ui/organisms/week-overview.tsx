import React, { useEffect } from 'react';
import { ScrollView } from 'react-native';
import { Container } from '../container';
import { Stack } from '../stack';
import { Button } from '../button';
import { WeekHeader } from '../molecules/week-header';
import { TimeCard } from '../molecules/time-card';
import { SleepCard } from '../molecules/sleep-card';
import { MoveCard } from '../molecules/move-card';
import { HighlightCard } from '../molecules/highlight-card';
import { useCalendarStore } from '@/store/calendarStore';
import { useHealthStore } from '@/store/healthStore';
import { useWeekStore, useCurrentWeekStart } from '@/store/weekStore';
import {
  generateWeekTitle,
  selectBestHighlight,
  calculateSleepRegularity,
  countLateNights,
  countActiveDays,
  calculateScheduledHours,
} from '@/lib/utils/week';
import { calculateWeeklyNonOverlappingScreenTime } from '@/lib/utils/time-overlap';

export function WeekOverview() {
  const weekStart = useCurrentWeekStart();
  const initializeCalendar = useCalendarStore((state) => state.initializeMockData);
  const initializeHealth = useHealthStore((state) => state.initializeMockData);
  const initializeWeek = useWeekStore((state) => state.initializeCurrentWeek);

  // Simple Zustand selectors - automatically optimized
  const allScheduledBlocks = useCalendarStore((state) => state.scheduledBlocks);
  const allHealthData = useHealthStore((state) => state.healthData);

  // Initialize data once
  useEffect(() => {
    initializeCalendar();
    initializeHealth();
    initializeWeek();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!weekStart) {
    return (
      <Container>
        <Stack gap={16}>
          <WeekHeader title={null} weekStart={''} weekEnd={''} />
        </Stack>
      </Container>
    );
  }

  // Calculate everything directly - Zustand selectors handle optimization
  const start = new Date(weekStart);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);

  const weekBlocks = allScheduledBlocks.filter((block) => {
    const blockDate = new Date(block.date);
    return blockDate >= start && blockDate < end;
  });

  const scheduledHours = calculateScheduledHours(weekBlocks);

  const healthData = allHealthData.filter((item) => {
    const itemDate = new Date(item.date);
    return itemDate >= start && itemDate < end;
  });

  const sleepData = healthData
    .map((d) => d.sleep?.duration)
    .filter((d): d is number => d !== undefined);
  const averageSleep =
    sleepData.length > 0
      ? sleepData.reduce((sum, d) => sum + d, 0) / sleepData.length
      : undefined;
  
  // Calculate total sleep hours for the week (average per night * 7 nights)
  const totalSleepHours = averageSleep ? averageSleep * 7 : 0;

  // Calculate total active minutes (movement) for the week
  const activeMinutesData = healthData
    .map((d) => d.activeMinutes)
    .filter((m): m is number => m !== undefined);
  const totalActiveMinutes = activeMinutesData.reduce((sum, m) => sum + m, 0);
  const totalMoveHours = totalActiveMinutes / 60; // Convert minutes to hours

  // Calculate non-overlapping screen time (screen time that doesn't overlap with scheduled)
  const totalScreenTimeMinutes = calculateWeeklyNonOverlappingScreenTime(
    healthData,
    weekBlocks
  );
  const totalScreenTimeHours = totalScreenTimeMinutes / 60; // Convert minutes to hours

  // Calculate commute time for the week
  const commuteMinutesData = healthData
    .map((d) => d.commuteMinutes)
    .filter((c): c is number => c !== undefined);
  const totalCommuteMinutes = commuteMinutesData.reduce((sum, c) => sum + c, 0);
  const totalCommuteHours = totalCommuteMinutes / 60; // Convert minutes to hours
  
  // Free hours = 168 - scheduled - sleep - move - screen time - commute
  const freeHours = Math.max(0, 168 - scheduledHours - totalSleepHours - totalMoveHours - totalScreenTimeHours - totalCommuteHours);

  const stepsData = healthData
    .map((d) => d.steps)
    .filter((s): s is number => s !== undefined);
  const totalSteps = stepsData.reduce((sum, s) => sum + s, 0);
  const activeDaysCount = stepsData.filter((s) => s > 5000).length;

  const endDate = new Date(start);
  endDate.setDate(endDate.getDate() + 6);

  const weekSummary = {
    weekStart,
    weekEnd: endDate.toISOString().split('T')[0],
    scheduledHours,
    freeHours,
    averageSleep,
    totalSteps: totalSteps || undefined,
    activeDays: activeDaysCount,
  };

  const weekTitle = generateWeekTitle(weekSummary);
  const regularity = calculateSleepRegularity(sleepData);
  const lateNights = countLateNights(healthData);

  // Calculate highlight
  const highlight = selectBestHighlight(weekSummary, healthData, weekBlocks);

  const handleReplay = () => {
    // TODO: Navigate to replay screen
    console.log('Replay pressed');
  };

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }}>
      <Container>
        <Stack gap={24}>
          <WeekHeader
            title={weekTitle}
            weekStart={weekSummary.weekStart}
            weekEnd={weekSummary.weekEnd}
          />

          <TimeCard
            scheduledHours={weekSummary.scheduledHours}
            sleepHours={totalSleepHours}
            moveHours={totalMoveHours}
            screenTimeHours={totalScreenTimeHours}
            commuteHours={totalCommuteHours}
            freeHours={freeHours}
            hasData={weekSummary.scheduledHours > 0 || totalSleepHours > 0 || totalMoveHours > 0 || totalScreenTimeHours > 0 || totalCommuteHours > 0}
          />

          <SleepCard
            averageSleep={weekSummary.averageSleep}
            regularity={regularity}
            lateNights={lateNights}
            hasData={weekSummary.averageSleep !== undefined}
          />

          <MoveCard
            totalSteps={weekSummary.totalSteps}
            activeDays={activeDaysCount}
            hasData={weekSummary.totalSteps !== undefined && weekSummary.totalSteps > 0}
          />

          <HighlightCard highlight={highlight} />

          <Stack gap={8}>
            <Button variant="primary" onPress={handleReplay}>
              Replay
            </Button>
            <Stack gap={4} style={{ alignItems: 'center' }}>
              {/* Optional: Add subtext here if needed */}
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </ScrollView>
  );
}

