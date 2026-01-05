import { WeekReplay, DayReplay } from '@/src/types/week';

export interface WeekInsights {
  busiestDay: string | null;
  mostActiveHour: string | null;
  totalEvents: number;
  calendarEvents: number;
  healthEvents: number;
  averageEventsPerDay: number;
  longestDay: number; // hours
  shortestDay: number; // hours
  peakActivityDay: string | null;
}

/**
 * Compute insights and patterns from week replay data
 */
export function computeInsights(replay: WeekReplay): WeekInsights {
  let totalEvents = 0;
  let calendarEvents = 0;
  let healthEvents = 0;
  const dayStats: Array<{ date: string; eventCount: number; hours: number }> = [];
  const hourCounts: Record<string, number> = {};

  replay.days.forEach((day: DayReplay) => {
    let dayHours = 0;
    const dayEventCount = day.events.length;
    totalEvents += dayEventCount;

    day.events.forEach((event) => {
      if (event.type === 'calendar') {
        calendarEvents++;
        const duration = (event.metadata?.duration as number) || 0.5;
        dayHours += duration;

        // Count hour activity
        const hour = event.time.split(':')[0];
        hourCounts[hour] = (hourCounts[hour] || 0) + 1;
      } else if (event.type === 'health') {
        healthEvents++;
        const hour = event.time.split(':')[0];
        hourCounts[hour] = (hourCounts[hour] || 0) + 1;
      }
    });

    dayStats.push({
      date: day.date,
      eventCount: dayEventCount,
      hours: dayHours,
    });
  });

  // Find busiest day (most events)
  const busiestDayData = dayStats.reduce(
    (max, day) => (day.eventCount > max.eventCount ? day : max),
    dayStats[0] || { date: '', eventCount: 0, hours: 0 }
  );

  // Find longest day (most scheduled hours)
  const longestDayData = dayStats.reduce(
    (max, day) => (day.hours > max.hours ? day : max),
    dayStats[0] || { date: '', eventCount: 0, hours: 0 }
  );

  const shortestDayData = dayStats.reduce(
    (min, day) => (day.hours < min.hours ? day : min),
    dayStats[0] || { date: '', eventCount: 0, hours: 0 }
  );

  // Find peak activity hour
  const peakHour = Object.entries(hourCounts).reduce(
    (max, [hour, count]) => (count > max.count ? { hour, count } : max),
    { hour: '', count: 0 }
  );

  const date = replay.days.find((d) => d.date === busiestDayData.date);
  const busiestDayName = date
    ? new Date(date.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long' })
    : null;

  const peakDay = replay.days.find((d) => d.date === longestDayData.date);
  const peakActivityDayName = peakDay
    ? new Date(peakDay.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long' })
    : null;

  return {
    busiestDay: busiestDayName,
    mostActiveHour: peakHour.hour ? `${peakHour.hour}:00` : null,
    totalEvents,
    calendarEvents,
    healthEvents,
    averageEventsPerDay: totalEvents / replay.days.length,
    longestDay: longestDayData.hours,
    shortestDay: shortestDayData.hours,
    peakActivityDay: peakActivityDayName,
  };
}

