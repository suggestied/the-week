import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { WeekSummary } from '@/src/types/week';
import { theme } from '@/src/constants/theme';
import { formatWeekRange } from '@/src/lib/dates';

interface ShareableCardProps {
  summary: WeekSummary;
  compact?: boolean;
}

export function ShareableCard({ summary, compact = false }: ShareableCardProps) {
  const scheduledHours = summary.stats.find(s => s.label === 'Scheduled')?.value || 0;
  const freeHours = summary.stats.find(s => s.label === 'Free')?.value || 0;
  const meetingsCount = summary.stats.find(s => s.label === 'Meetings')?.value || 0;
  const stepsCount = summary.stats.find(s => s.label === 'Steps')?.value || 0;

  // Calculate a "score" for virality
  const totalActivity = scheduledHours + (stepsCount / 10);
  const isImpressive = totalActivity > 60 || meetingsCount > 20 || stepsCount > 40;

  if (compact) {
    return (
      <View style={styles.compactCard}>
        <View style={styles.compactHeader}>
          <Text style={styles.compactTitle}>{summary.title}</Text>
          <Text style={styles.compactWeek}>{formatWeekRange(summary.weekStart)}</Text>
        </View>
        <View style={styles.compactStats}>
          <View style={styles.compactStatItem}>
            <Text style={styles.compactStatValue}>{Math.round(scheduledHours)}</Text>
            <Text style={styles.compactStatLabel}>hours scheduled</Text>
          </View>
          <View style={styles.compactStatItem}>
            <Text style={styles.compactStatValue}>{meetingsCount}</Text>
            <Text style={styles.compactStatLabel}>meetings</Text>
          </View>
          <View style={styles.compactStatItem}>
            <Text style={styles.compactStatValue}>{stepsCount}</Text>
            <Text style={styles.compactStatLabel}>k steps</Text>
          </View>
        </View>
        <View style={styles.compactVibeContainer}>
          <Text style={styles.compactVibe}>{summary.vibe}</Text>
        </View>
        <View style={styles.compactFooter}>
          <Text style={styles.compactFooterText}>The Week</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{summary.title}</Text>
          <Text style={styles.weekRange}>{formatWeekRange(summary.weekStart)}</Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        {summary.stats.map((stat, index) => (
          <View key={index} style={styles.statItem}>
            <View style={styles.statIconContainer}>
              <FontAwesome
                name={
                  stat.label.includes('Scheduled') ? 'calendar' :
                  stat.label.includes('Free') ? 'clock-o' :
                  stat.label.includes('Meeting') ? 'users' : 'road'
                }
                size={20}
                color={theme.colors.accent}
              />
            </View>
            <Text style={styles.statValue}>
              {stat.value}
              {stat.unit}
            </Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.vibeContainer}>
        <Text style={styles.vibe}>{summary.vibe}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>The Week</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 600,
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xl + theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  titleContainer: {
    marginBottom: theme.spacing.sm,
  },
  title: {
    ...theme.typography.title,
    color: theme.colors.text,
    fontSize: 42,
    fontWeight: '700',
    letterSpacing: -1,
    lineHeight: 50,
    marginBottom: theme.spacing.xs,
  },
  weekRange: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontSize: 16,
    letterSpacing: 0.2,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  statItem: {
    width: '48%',
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md + theme.spacing.xs,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.cardBackgroundElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  statValue: {
    ...theme.typography.title,
    color: theme.colors.text,
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: -0.8,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
  },
  vibeContainer: {
    marginBottom: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  vibe: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  footer: {
    alignItems: 'center',
    paddingTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  footerText: {
    ...theme.typography.caption,
    color: theme.colors.textTertiary,
    fontSize: 14,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  // Compact version for sharing - more viral design
  compactCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.xl + theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  compactHeader: {
    marginBottom: theme.spacing.xl,
    alignItems: 'center',
  },
  compactTitle: {
    ...theme.typography.title,
    color: theme.colors.text,
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: -1,
    marginBottom: theme.spacing.xs + 2,
    textAlign: 'center',
    lineHeight: 44,
  },
  compactWeek: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontSize: 14,
    letterSpacing: 0.3,
  },
  compactStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: theme.spacing.xl,
    paddingVertical: theme.spacing.lg + theme.spacing.xs,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  compactStatItem: {
    alignItems: 'center',
    flex: 1,
  },
  compactStatValue: {
    ...theme.typography.title,
    color: theme.colors.text,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
    marginBottom: theme.spacing.xs,
    lineHeight: 38,
  },
  compactStatLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  compactVibeContainer: {
    marginBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.xs,
  },
  compactVibe: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    letterSpacing: -0.1,
  },
  compactFooter: {
    alignItems: 'center',
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
  },
  compactFooterText: {
    ...theme.typography.caption,
    color: theme.colors.textTertiary,
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
});
