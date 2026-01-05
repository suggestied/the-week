import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { WeekSummary } from '@/src/types/week';
import { WeekSummaryView } from '@/src/components/WeekSummaryView';
import { mockWeekSource } from '@/src/data/mockWeekSource';
import { getCurrentWeekStart } from '@/src/lib/dates';
import { theme } from '@/src/constants/theme';

export default function WeekScreen() {
  const [summary, setSummary] = useState<WeekSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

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

  const handleSharePress = () => {
    if (summary) {
      router.push({
        pathname: '/share-card',
        params: { weekStart: summary.weekStart },
      });
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.accent} />
      </View>
    );
  }

  if (!summary) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No Data Available</Text>
        <Text style={styles.emptyText}>
          We're setting things up. Your week summary will appear here soon.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.shareButtonContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.shareButton,
            pressed && styles.shareButtonPressed,
          ]}
          onPress={handleSharePress}
        >
          <FontAwesome name="share" size={16} color={theme.colors.text} />
        </Pressable>
      </View>
      <WeekSummaryView summary={summary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  shareButtonContainer: {
    position: 'absolute',
    top: 60,
    right: theme.spacing.md,
    zIndex: 10,
  },
  shareButton: {
    width: 36,
    height: 36,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  shareButtonPressed: {
    opacity: 0.7,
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
    paddingHorizontal: theme.spacing.xl + theme.spacing.md,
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
