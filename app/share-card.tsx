import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, ActivityIndicator, Text, Share, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { WeekSummary } from '@/src/types/week';
import { ShareableCard } from '@/src/components/ShareableCard';
import { mockWeekSource } from '@/src/data/mockWeekSource';
import { getCurrentWeekStart } from '@/src/lib/dates';
import { theme } from '@/src/constants/theme';
import { formatWeekRange } from '@/src/lib/dates';
import { computeComparisonPercentile } from '@/src/lib/compute/computeComparisonPercentile';

export default function ShareCardScreen() {
  const { weekStart } = useLocalSearchParams<{ weekStart?: string }>();
  const [summary, setSummary] = useState<WeekSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadSummary() {
      try {
        const targetWeekStart = weekStart || getCurrentWeekStart();
        const weekSummary = await mockWeekSource.getWeekSummary(targetWeekStart);
        setSummary(weekSummary);
      } catch (error) {
        console.error('Error loading summary:', error);
      } finally {
        setLoading(false);
      }
    }

    loadSummary();
  }, [weekStart]);

  const handleShare = async () => {
    if (!summary) return;

    const scheduledHours = summary.stats.find(s => s.label === 'Scheduled')?.value || 0;
    const meetingsCount = summary.stats.find(s => s.label === 'Meetings')?.value || 0;
    const stepsCount = summary.stats.find(s => s.label === 'Steps')?.value || 0;

    // Get comparison data
    const allWeeks = await mockWeekSource.getHistory();
    const previousWeeks = allWeeks.filter(w => w.weekStart < summary.weekStart);
    let comparisonText = '';
    
    if (previousWeeks.length > 0) {
      const percentile = computeComparisonPercentile(summary, previousWeeks);
      if (percentile.overallPercentile >= 80) {
        comparisonText = `\n🏆 Better than ${percentile.overallPercentile}% of my weeks!\n\n`;
      } else if (percentile.overallPercentile >= 60) {
        comparisonText = `\n✨ Top ${100 - percentile.overallPercentile}% of my weeks!\n\n`;
      }
    }

    const shareText = `📅 ${summary.title}\n\n` +
      `${formatWeekRange(summary.weekStart)}\n\n` +
      `📊 ${Math.round(scheduledHours)}h scheduled\n` +
      `👥 ${meetingsCount} meetings\n` +
      `🚶 ${stepsCount}k steps\n\n` +
      `${summary.vibe}${comparisonText}` +
      `Check out The Week to see your weekly recap!`;

    try {
      await Share.share({
        message: shareText,
        title: summary.title,
      });
    } catch (error) {
      console.error('Error sharing:', error);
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
        <Text style={styles.emptyText}>Unable to load week data</Text>
      </View>
    );
  }

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.cardContainer}>
        <ShareableCard summary={summary} compact={true} />
      </View>

      <View style={styles.actionsContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.shareButton,
            pressed && styles.shareButtonPressed,
          ]}
          onPress={handleShare}
        >
          <FontAwesome name="share" size={18} color={theme.colors.text} />
          <Text style={styles.shareButtonText}>Share Your Week</Text>
        </Pressable>
      </View>

      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>Close</Text>
      </Pressable>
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
    alignItems: 'center',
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
  cardContainer: {
    marginBottom: theme.spacing.xl,
    alignItems: 'center',
    width: '100%',
  },
  actionsContainer: {
    width: '100%',
    maxWidth: 400,
    marginBottom: theme.spacing.md,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    gap: theme.spacing.sm,
  },
  shareButtonPressed: {
    opacity: 0.7,
  },
  shareButtonText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    padding: theme.spacing.md,
    alignItems: 'center',
  },
  backButtonText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontSize: 15,
  },
});
