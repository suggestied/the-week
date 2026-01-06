import React from 'react';
import { Card } from '../card';
import { Text } from '../text';
import { Stack } from '../stack';
import { useThemeColor } from '@/components/Themed';

export interface MoveCardProps {
  totalSteps?: number;
  activeDays?: number;
  hasData: boolean;
}

export function MoveCard({ totalSteps, activeDays, hasData }: MoveCardProps) {
  const mutedForeground = useThemeColor({}, 'mutedForeground');

  if (!hasData || totalSteps === undefined) {
    return (
      <Card>
        <Stack gap={8}>
          <Text variant="h2">Move</Text>
          <Text variant="body" style={{ color: mutedForeground }}>
            No movement data available
          </Text>
        </Stack>
      </Card>
    );
  }

  return (
    <Card>
      <Stack gap={12}>
        <Text variant="h2">Move</Text>
        <Stack gap={8}>
          <Text variant="body">{totalSteps.toLocaleString()} steps</Text>
          {activeDays !== undefined && (
            <Text variant="body">Active {activeDays} days</Text>
          )}
        </Stack>
      </Stack>
    </Card>
  );
}

