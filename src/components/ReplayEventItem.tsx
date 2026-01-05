import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ReplayEvent } from '@/src/types/week';
import { theme } from '@/src/constants/theme';

interface ReplayEventItemProps {
  event: ReplayEvent;
}

export function ReplayEventItem({ event }: ReplayEventItemProps) {
  const icon = event.type === 'calendar' ? '📅' : '🏃';
  const typeColor = event.type === 'calendar' ? theme.colors.accent : theme.colors.deltaPositive;

  return (
    <View style={styles.container}>
      <View style={styles.timeContainer}>
        <Text style={styles.time}>{event.time}</Text>
      </View>
      <View style={[styles.iconContainer, { backgroundColor: typeColor + '20' }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{event.title}</Text>
        {event.metadata && (
          <Text style={styles.metadata}>
            {event.type === 'calendar' && event.metadata.duration
              ? `${event.metadata.duration}h`
              : event.type === 'health' && event.metadata.steps
              ? `${Math.round((event.metadata.steps as number) / 1000)}k steps`
              : null}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
    paddingLeft: theme.spacing.md,
  },
  timeContainer: {
    width: 60,
    paddingTop: 2,
  },
  time: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
  },
  icon: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingBottom: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  title: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  metadata: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
  },
});

