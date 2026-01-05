import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { WeekSummary } from '@/src/types/week';
import { WeekSummaryView } from '@/src/components/WeekSummaryView';
import { mockWeekSource } from '@/src/data/mockWeekSource';
import { getCurrentWeekStart } from '@/src/lib/dates';
import { theme } from '@/src/constants/theme';

export default function WeekScreen() {
  const [summary, setSummary] = useState<WeekSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWeek() {
      try {
        const weekStart = getCurrentWeekStart();
        const weekSummary = await mockWeekSource.getWeekSummary(weekStart);
        setSummary(weekSummary);
      } catch (error) {
        console.error('Error loading week:', error);
      } finally {
        setLoading(false);
      }
    }

    loadWeek();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  if (!summary) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <WeekSummaryView summary={summary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
