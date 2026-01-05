import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { WeekSummary } from '@/src/types/week';
import { theme } from '@/src/constants/theme';
import { formatWeekRange } from '@/src/lib/dates';

interface WeekSummaryCardProps {
  summary: WeekSummary;
  onPress: () => void;
}

export function WeekSummaryCard({ summary, onPress }: WeekSummaryCardProps) {
  const scheduledHours = summary.stats.find(s => s.label === 'Scheduled Hours')?.value || 0;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.weekRange}>{formatWeekRange(summary.weekStart)}</Text>
          <Text style={styles.statPreview}>{Math.round(scheduledHours)}h scheduled</Text>
        </View>
        <Text style={styles.title}>{summary.title}</Text>
        <Text style={styles.vibe} numberOfLines={1}>
          {summary.vibe}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    marginHorizontal: theme.spacing.md,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.7,
  },
  content: {
    padding: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: theme.spacing.sm,
  },
  weekRange: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  statPreview: {
    ...theme.typography.caption,
    color: theme.colors.accent,
  },
  title: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  vibe: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
});

