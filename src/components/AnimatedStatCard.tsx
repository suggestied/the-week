import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring } from 'react-native-reanimated';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { StatCard as StatCardType } from '@/src/types/week';
import { theme } from '@/src/constants/theme';

interface AnimatedStatCardProps {
  stat: StatCardType;
  delay?: number;
}

function getIconForStat(label: string): React.ComponentProps<typeof FontAwesome>['name'] {
  if (label.includes('Scheduled')) return 'calendar';
  if (label.includes('Free')) return 'clock-o';
  if (label.includes('Meeting')) return 'users';
  if (label.includes('Step')) return 'road';
  return 'circle';
}

export function AnimatedStatCard({ stat, delay = 0 }: AnimatedStatCardProps) {
  const { label, value, unit, delta, deltaType } = stat;

  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);
  const scale = useSharedValue(0.95);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: theme.animation.normal });
    translateY.value = withSpring(0, { damping: 15, stiffness: 150 });
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  const deltaColor =
    deltaType === 'increase'
      ? theme.colors.deltaPositive
      : deltaType === 'decrease'
      ? theme.colors.deltaNegative
      : theme.colors.textSecondary;

  const deltaSign = deltaType === 'increase' ? '+' : deltaType === 'decrease' ? '-' : '';
  const iconName = getIconForStat(label);

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <FontAwesome name={iconName} size={16} color={theme.colors.accent} />
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={styles.value}>
          {value}
          {unit && <Text style={styles.unit}> {unit}</Text>}
        </Text>
      </View>
      {delta !== undefined && deltaType !== 'neutral' && (
        <View style={styles.deltaContainer}>
          <View style={[styles.deltaIndicator, { backgroundColor: deltaColor + '30' }]}>
            <FontAwesome
              name={deltaType === 'increase' ? 'arrow-up' : 'arrow-down'}
              size={10}
              color={deltaColor}
              style={styles.deltaIcon}
            />
          </View>
          <Text style={[styles.delta, { color: deltaColor }]}>
            {deltaSign}
            {Math.abs(delta)}
            {unit} vs avg
          </Text>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    minHeight: 120,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  iconContainer: {
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.xs,
    backgroundColor: theme.colors.cardBackgroundElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    flex: 1,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: theme.spacing.xs,
  },
  value: {
    ...theme.typography.title,
    color: theme.colors.text,
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  unit: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textSecondary,
    fontSize: 20,
    fontWeight: '500',
    marginLeft: 2,
  },
  deltaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
  },
  deltaIndicator: {
    width: 20,
    height: 20,
    borderRadius: theme.borderRadius.xs,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.xs,
  },
  deltaIcon: {
    marginTop: 1,
  },
  delta: {
    ...theme.typography.small,
    fontWeight: '500',
  },
});

