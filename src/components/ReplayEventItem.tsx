import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { ReplayEvent } from '@/src/types/week';
import { theme } from '@/src/constants/theme';

interface ReplayEventItemProps {
  event: ReplayEvent;
  isLast?: boolean;
}

export function ReplayEventItem({ event, isLast = false }: ReplayEventItemProps) {
  const iconName = event.type === 'calendar' ? 'calendar' : 'heartbeat';
  const typeColor = event.type === 'calendar' ? theme.colors.accent : theme.colors.deltaPositive;

  return (
    <View style={[styles.container, isLast && styles.lastItem]}>
      <View style={styles.timeContainer}>
        <Text style={styles.time}>{event.time}</Text>
      </View>
      <View style={[styles.iconContainer, { backgroundColor: typeColor + '20' }]}>
        <FontAwesome name={iconName} size={12} color={typeColor} />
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
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  lastItem: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  timeContainer: {
    width: 56,
    paddingTop: 2,
  },
  time: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontWeight: '500',
    fontSize: 13,
    letterSpacing: 0.1,
  },
  iconContainer: {
    width: 24,
    height: 24,
    borderRadius: theme.borderRadius.xs - 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.sm,
    marginTop: 2,
  },
  content: {
    flex: 1,
    paddingTop: 2,
  },
  title: {
    ...theme.typography.bodyMedium,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs / 2,
    fontSize: 15,
    letterSpacing: -0.1,
    lineHeight: 21,
  },
  metadata: {
    ...theme.typography.small,
    color: theme.colors.textTertiary,
    fontSize: 11,
    letterSpacing: 0.1,
  },
});
