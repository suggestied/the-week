import { WeekOverview } from '@/components/ui/organisms/week-overview';
import { useCalendarStore } from '@/store/calendarStore';
import { useHealthStore } from '@/store/healthStore';
import { useWeekStore } from '@/store/weekStore';
import React, { useEffect } from 'react';

export default function WeekScreen() {
  const initializeCalendar = useCalendarStore((state) => state.initializeMockData);
  const initializeHealth = useHealthStore((state) => state.initializeMockData);
  const initializeWeek = useWeekStore((state) => state.initializeCurrentWeek);

  // Initialize data once on mount
  useEffect(() => {
    initializeCalendar();
    initializeHealth();
    initializeWeek();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <WeekOverview />;
}
