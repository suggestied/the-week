import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DayReplay } from '@/src/types/week';
import { ReplayEventItem } from './ReplayEventItem';
import { theme } from '@/src/constants/theme';
import { parseISODate } from '@/src/lib/dates';

interface DayTimelineProps {
  day: DayReplay;
}

export function DayTimeline({ day }: DayTimelineProps) {
  const date = parseISODate(day.date);
  const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
  const dayNumber = date.getDate();
  const monthName = date.toLocaleDateString('en-US', { month: 'short' });

  if (day.events.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.dayName}>{dayName}</Text>
          <Text style={styles.date}>
            {monthName} {dayNumber}
          </Text>
        </View>
        <Text style={styles.emptyText}>No events</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.dayName}>{dayName}</Text>
        <Text style={styles.date}>
          {monthName} {dayNumber}
        </Text>
      </View>
      <View style={styles.events}>
        {day.events.map((event, index) => (
          <ReplayEventItem key={index} event={event} />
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
    alignItems: 'baseline',
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  },
  dayName: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
  },
  date: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  events: {
    paddingLeft: 0,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
});

