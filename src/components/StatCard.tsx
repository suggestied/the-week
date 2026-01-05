import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatCard as StatCardType } from '@/src/types/week';
import { theme } from '@/src/constants/theme';

interface StatCardProps {
  stat: StatCardType;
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

  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={styles.value}>
          {value}
          {unit && <Text style={styles.unit}> {unit}</Text>}
        </Text>
      </View>
      {delta !== undefined && deltaType !== 'neutral' && (
        <Text style={[styles.delta, { color: deltaColor }]}>
          {deltaSign}
          {Math.abs(delta)}
          {unit} vs avg
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    minHeight: 100,
    justifyContent: 'space-between',
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    ...theme.typography.title,
    color: theme.colors.text,
    fontSize: 32,
  },
  unit: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    fontSize: 20,
  },
  delta: {
    ...theme.typography.small,
    marginTop: theme.spacing.xs,
  },
});

