import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { WeekSummary } from '@/src/types/week';
import { StatCard } from './StatCard';
import { theme } from '@/src/constants/theme';

interface WeekSummaryViewProps {
  summary: WeekSummary;
}

export function WeekSummaryView({ summary }: WeekSummaryViewProps) {
  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      bounces={true}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{summary.title}</Text>
        <Text style={styles.vibe}>{summary.vibe}</Text>
      </View>

      <View style={styles.statsGrid}>
        {summary.stats.map((stat, index) => (
          <View key={index} style={styles.statCardWrapper}>
            <StatCard stat={stat} />
          </View>
        ))}
      </View>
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
  title: {
    ...theme.typography.title,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
    letterSpacing: -0.6,
    lineHeight: 38,
    fontSize: 32,
  },
  vibe: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    lineHeight: 24,
    letterSpacing: -0.1,
    fontSize: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -theme.spacing.xs,
  },
  statCardWrapper: {
    width: '50%',
    padding: theme.spacing.xs,
  },
});
