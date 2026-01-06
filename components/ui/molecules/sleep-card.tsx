import React from 'react';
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

  if (!hasData || averageSleep === undefined) {
    return (
      <Card>
        <Stack gap={8}>
          <Text variant="h2">Sleep</Text>
          <Text variant="body" style={{ color: mutedForeground }}>
            No sleep data this week
          </Text>
        </Stack>
      </Card>
    );
  }

  return (
    <Card>
      <Stack gap={12}>
        <Text variant="h2">Sleep</Text>
        <Stack gap={8}>
          <Text variant="body">Avg {formatSleepDuration(averageSleep)}</Text>
          <Row gap={8} align="center">
            {regularity && (
              <Pill variant={regularity === 'Stable' ? 'neutral' : 'deltaDown'}>
                {regularity}
              </Pill>
            )}
            {lateNights !== undefined && lateNights > 0 && (
              <Text variant="muted">Late nights: {lateNights}</Text>
            )}
          </Row>
        </Stack>
      </Stack>
    </Card>
  );
}

