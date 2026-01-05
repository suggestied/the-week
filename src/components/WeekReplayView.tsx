import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { WeekReplay } from '@/src/types/week';
import { DayTimeline } from './DayTimeline';
import { theme } from '@/src/constants/theme';
import { formatWeekRange } from '@/src/lib/dates';

interface WeekReplayViewProps {
  replay: WeekReplay;
}

export function WeekReplayView({ replay }: WeekReplayViewProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.weekRange}>{formatWeekRange(replay.weekStart)}</Text>
      </View>
      {replay.days.map((day, index) => (
        <DayTimeline key={index} day={day} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  header: {
    marginBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
  },
  weekRange: {
    ...theme.typography.subtitle,
    color: theme.colors.textSecondary,
  },
});

