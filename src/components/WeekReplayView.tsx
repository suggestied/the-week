import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { WeekReplay } from '@/src/types/week';
import { DayTimeline } from './DayTimeline';
import { theme } from '@/src/constants/theme';
import { formatWeekRange } from '@/src/lib/dates';
import { computeInsights } from '@/src/lib/compute/computeInsights';

interface WeekReplayViewProps {
  replay: WeekReplay;
}

export function WeekReplayView({ replay }: WeekReplayViewProps) {
  const insights = computeInsights(replay);

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      bounces={true}
    >
      <View style={styles.header}>
        <Text style={styles.weekRange}>{formatWeekRange(replay.weekStart)}</Text>
        {insights.busiestDay && (
          <Text style={styles.insight}>
            {insights.busiestDay} was your busiest day
          </Text>
        )}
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
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xxl + theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  weekRange: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
    fontSize: 19,
    fontWeight: '600',
    letterSpacing: -0.3,
    lineHeight: 26,
  },
  insight: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
    fontSize: 13,
    letterSpacing: 0.1,
  },
});
