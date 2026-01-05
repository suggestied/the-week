import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DayReplay } from '@/src/types/week';
import { ReplayEventItem } from './ReplayEventItem';
import { theme } from '@/src/constants/theme';
import { parseISODate } from '@/src/lib/dates';

interface DayTimelineProps {
  day: DayReplay;
}

function calculateDayStats(day: DayReplay) {
  let scheduledHours = 0;
  let eventCount = day.events.length;
  
  day.events.forEach((event) => {
    if (event.type === 'calendar') {
      const duration = (event.metadata?.duration as number) || 0.5;
      scheduledHours += duration;
    }
  });

  return { scheduledHours, eventCount };
}

export function DayTimeline({ day }: DayTimelineProps) {
  const date = parseISODate(day.date);
  const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
  const dayNumber = date.getDate();
  const monthName = date.toLocaleDateString('en-US', { month: 'short' });
  
  const { scheduledHours, eventCount } = calculateDayStats(day);

  if (day.events.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.dayName}>{dayName}</Text>
            <Text style={styles.date}>
              {monthName} {dayNumber}
            </Text>
          </View>
        </View>
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>No events</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.dayName}>{dayName}</Text>
          <Text style={styles.date}>
            {monthName} {dayNumber}
          </Text>
        </View>
        {eventCount > 0 && (
          <View style={styles.stats}>
            <Text style={styles.statText}>
              {eventCount} {eventCount === 1 ? 'event' : 'events'}
              {scheduledHours > 0 && (
                <Text style={styles.statTextSecondary}>
                  {' '}• {Math.round(scheduledHours * 10) / 10}h
                </Text>
              )}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.eventsCard}>
        {day.events.map((event, index) => (
          <ReplayEventItem 
            key={index} 
            event={event}
            isLast={index === day.events.length - 1}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  dayName: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
    fontSize: 19,
    fontWeight: '600',
    letterSpacing: -0.3,
    lineHeight: 26,
  },
  date: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontSize: 13,
    letterSpacing: 0.1,
  },
  stats: {
    alignItems: 'flex-end',
  },
  statText: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
    fontSize: 11,
    letterSpacing: 0.1,
  },
  statTextSecondary: {
    ...theme.typography.small,
    color: theme.colors.textTertiary,
    fontSize: 11,
  },
  eventsCard: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  emptyCard: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    borderStyle: 'dashed',
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textTertiary,
    fontStyle: 'italic',
    fontSize: 15,
  },
});
