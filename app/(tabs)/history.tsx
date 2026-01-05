import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Text, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { WeekSummary } from '@/src/types/week';
import { WeekSummaryCard } from '@/src/components/WeekSummaryCard';
import { mockWeekSource } from '@/src/data/mockWeekSource';
import { theme } from '@/src/constants/theme';

export default function HistoryScreen() {
  const [summaries, setSummaries] = useState<WeekSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadHistory() {
      try {
        const history = await mockWeekSource.getHistory();
        setSummaries(history);
      } catch (error) {
        console.error('Error loading history:', error);
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  const handleWeekPress = (weekStart: string) => {
    router.push({
      pathname: '/replay',
      params: { weekStart },
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  if (summaries.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Your Week History</Text>
        <Text style={styles.emptyText}>
          Past weeks will show up here automatically. Check back next week to see your summary.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      bounces={true}
    >
      {summaries.map((summary) => (
        <WeekSummaryCard
          key={summary.weekStart}
          summary={summary}
          onPress={() => handleWeekPress(summary.weekStart)}
        />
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
  loadingContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  emptyTitle: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    letterSpacing: -0.1,
    fontSize: 16,
  },
});
