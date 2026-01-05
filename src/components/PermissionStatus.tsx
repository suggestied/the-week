import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/src/constants/theme';

interface PermissionStatusProps {
  label: string;
  status: 'granted' | 'denied' | 'undetermined';
}

export function PermissionStatus({ label, status }: PermissionStatusProps) {
  const statusColor =
    status === 'granted'
      ? theme.colors.deltaPositive
      : status === 'denied'
      ? theme.colors.deltaNegative
      : theme.colors.textSecondary;

  const statusText =
    status === 'granted' ? 'Granted' : status === 'denied' ? 'Denied' : 'Not Requested';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.statusRow}>
        <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
        <Text style={[styles.statusText, { color: statusColor }]}>{statusText}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.cardBackground,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
  },
  label: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: theme.spacing.sm,
  },
  statusText: {
    ...theme.typography.body,
    fontWeight: '500',
  },
});

