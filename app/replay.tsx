import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { WeekReplay } from '@/src/types/week';
import { WeekReplayView } from '@/src/components/WeekReplayView';
import { mockWeekSource } from '@/src/data/mockWeekSource';
import { theme } from '@/src/constants/theme';

export default function ReplayScreen() {
  const { weekStart } = useLocalSearchParams<{ weekStart: string }>();
  const [replay, setReplay] = useState<WeekReplay | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReplay() {
      if (!weekStart) {
        setLoading(false);
        return;
      }

      try {
        const weekReplay = await mockWeekSource.getWeekReplay(weekStart);
        setReplay(weekReplay);
      } catch (error) {
        console.error('Error loading replay:', error);
      } finally {
        setLoading(false);
      }
    }

    loadReplay();
  }, [weekStart]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  if (!replay) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Unable to load replay data</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <WeekReplayView replay={replay} />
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
  emptyContainer: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});

