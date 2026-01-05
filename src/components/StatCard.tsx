import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { StatCard as StatCardType } from '@/src/types/week';
import { theme } from '@/src/constants/theme';

interface StatCardProps {
  stat: StatCardType;
}

function getIconForStat(label: string): React.ComponentProps<typeof FontAwesome>['name'] {
  if (label.includes('Scheduled')) return 'calendar';
  if (label.includes('Free')) return 'clock-o';
  if (label.includes('Meeting')) return 'users';
  if (label.includes('Step')) return 'road';
  return 'circle';
}

export function StatCard({ stat }: StatCardProps) {
  const { label, value, unit, delta, deltaType } = stat;

  const deltaColor =
    deltaType === 'increase'
      ? theme.colors.deltaPositive
      : deltaType === 'decrease'
      ? theme.colors.deltaNegative
      : theme.colors.textSecondary;

  const deltaSign = deltaType === 'increase' ? '+' : deltaType === 'decrease' ? '-' : '';
  const iconName = getIconForStat(label);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <FontAwesome name={iconName} size={14} color={theme.colors.accent} />
        </View>
        <Text style={styles.label} numberOfLines={1}>{label}</Text>
      </View>
      <View style={styles.valueContainer}>
        <Text style={styles.value}>
          {value}
          {unit && <Text style={styles.unit}>{unit}</Text>}
        </Text>
      </View>
      {delta !== undefined && deltaType !== 'neutral' && (
        <View style={styles.deltaContainer}>
          <View style={[styles.deltaIndicator, { backgroundColor: deltaColor + '25' }]}>
            <FontAwesome
              name={deltaType === 'increase' ? 'arrow-up' : 'arrow-down'}
              size={9}
              color={deltaColor}
            />
          </View>
          <Text style={[styles.delta, { color: deltaColor }]} numberOfLines={1}>
            {deltaSign}
            {Math.abs(delta)}
            {unit} vs avg
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    minHeight: 115,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  iconContainer: {
    width: 22,
    height: 22,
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
    fontSize: 13,
    letterSpacing: 0.2,
  },
  valueContainer: {
    marginBottom: theme.spacing.xs,
  },
  value: {
    ...theme.typography.title,
    color: theme.colors.text,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
    lineHeight: 38,
  },
  unit: {
    ...theme.typography.bodyMedium,
    color: theme.colors.textSecondary,
    fontSize: 18,
    fontWeight: '500',
    marginLeft: 3,
    letterSpacing: -0.2,
  },
  deltaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
  },
  deltaIndicator: {
    width: 18,
    height: 18,
    borderRadius: theme.borderRadius.xs - 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.xs,
  },
  delta: {
    ...theme.typography.small,
    fontWeight: '500',
    fontSize: 11,
    letterSpacing: 0.1,
  },
});
