import React from 'react';
import { View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Card } from '../card';
import { Text } from '../text';
import { Stack } from '../stack';
import { Row } from '../row';
import { Pill } from '../pill';
import { useThemeColor } from '@/components/Themed';
import { formatSleepDuration } from '@/lib/utils/week';

export interface SleepCardProps {
  averageSleep?: number;
  regularity?: 'Stable' | 'Irregular';
  lateNights?: number;
  hasData: boolean;
}

export function SleepCard({
  averageSleep,
  regularity,
  lateNights,
  hasData,
}: SleepCardProps) {
  const mutedForeground = useThemeColor({}, 'mutedForeground');
  const success = useThemeColor({}, 'success');

  if (!hasData || averageSleep === undefined) {
    return (
      <Card>
        <Stack gap={12}>
          <Row gap={8} align="center">
            <FontAwesome name="bed" size={20} color={mutedForeground} />
            <Text variant="h2">Sleep</Text>
          </Row>
          <Text variant="body" style={{ color: mutedForeground }}>
            No sleep data this week
          </Text>
        </Stack>
      </Card>
    );
  }

  return (
    <Card style={{ flex: 1 }}>
      <Stack style={{ flex: 1, justifyContent: 'space-between' }}>
        <Row gap={8} align="center">
          <FontAwesome name="bed" size={20} color={success} />
          <Text variant="h2">Sleep</Text>
        </Row>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text variant="h1">{formatSleepDuration(averageSleep)}</Text>
        </View>
        <Stack gap={8}>
          {regularity && (
            <Pill variant={regularity === 'Stable' ? 'neutral' : 'deltaDown'}>
              {regularity}
            </Pill>
          )}
        </Stack>
      </Stack>
    </Card>
  );
}

