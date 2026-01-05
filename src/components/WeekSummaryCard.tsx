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
  const scheduledHours = summary.stats.find(s => s.label === 'Scheduled')?.value || 0;
  const meetingsCount = summary.stats.find(s => s.label === 'Meetings')?.value || 0;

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
          {scheduledHours > 0 && (
            <Text style={styles.statPreview}>{Math.round(scheduledHours)}h</Text>
          )}
        </View>
        <Text style={styles.title} numberOfLines={1}>{summary.title}</Text>
        <Text style={styles.vibe} numberOfLines={2}>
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
    marginHorizontal: theme.spacing.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    minHeight: 100,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
    borderColor: theme.colors.border,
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
    fontWeight: '500',
    fontSize: 13,
    letterSpacing: 0.1,
  },
  statPreview: {
    ...theme.typography.caption,
    color: theme.colors.accent,
    fontWeight: '600',
    fontSize: 13,
    letterSpacing: 0.1,
  },
  title: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
    fontWeight: '600',
    fontSize: 19,
    letterSpacing: -0.3,
    lineHeight: 26,
  },
  vibe: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: -0.1,
  },
});
