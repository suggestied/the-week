import React from 'react';
import { View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Card } from '../card';
import { Text } from '../text';
import { Stack } from '../stack';
import { Row } from '../row';
import { Pill } from '../pill';
import { useThemeColor } from '@/components/Themed';

export interface MoveCardProps {
  totalSteps?: number;
  activeDays?: number;
  hasData: boolean;
}

export function MoveCard({ totalSteps, activeDays, hasData }: MoveCardProps) {
  const mutedForeground = useThemeColor({}, 'mutedForeground');
  const deltaDown = useThemeColor({}, 'deltaDown');

  if (!hasData || totalSteps === undefined) {
    return (
      <Card>
        <Stack gap={12}>
          <Row gap={8} align="center">
            <FontAwesome name="heart" size={20} color={mutedForeground} />
            <Text variant="h2">Move</Text>
          </Row>
          <Text variant="body" style={{ color: mutedForeground }}>
            No movement data available
          </Text>
        </Stack>
      </Card>
    );
  }

  const avgSteps = Math.round(totalSteps / 7);

  return (
    <Card style={{ flex: 1 }}>
      <Stack style={{ flex: 1, justifyContent: 'space-between' }}>
        <Row gap={8} align="center">
          <FontAwesome name="heart" size={20} color={deltaDown} />
          <Text variant="h2">Move</Text>
        </Row>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text variant="h1">{totalSteps.toLocaleString()}</Text>
        </View>
        <Stack gap={8}>
          {activeDays !== undefined && (
            <Pill variant="neutral">
              Active {activeDays} day{activeDays !== 1 ? 's' : ''}
            </Pill>
          )}
        </Stack>
      </Stack>
    </Card>
  );
}

