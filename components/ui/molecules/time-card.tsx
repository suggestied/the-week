import React from 'react';
import { View } from 'react-native';
import { Card } from '../card';
import { Text } from '../text';
import { ProgressBar } from '../progress-bar';
import { Stack } from '../stack';
import { Row } from '../row';
import { useThemeColor } from '@/components/Themed';

export interface TimeCardProps {
  scheduledHours: number;
  sleepHours?: number;
  moveHours?: number;
  freeHours: number;
  hasData: boolean;
}

export function TimeCard({ scheduledHours, sleepHours, moveHours, freeHours, hasData }: TimeCardProps) {
  const mutedForeground = useThemeColor({}, 'mutedForeground');
  const accent = useThemeColor({}, 'accent');
  const success = useThemeColor({}, 'success');
  const deltaDown = useThemeColor({}, 'deltaDown'); // Red for move

  if (!hasData) {
    return (
      <Card>
        <Stack gap={8}>
          <Text variant="h2">Time</Text>
          <Text variant="body" style={{ color: mutedForeground }}>
            Connect Calendar
          </Text>
        </Stack>
      </Card>
    );
  }

  const totalHours = 168; // Full week
  
  // Build segments for progress bar (order: scheduled, sleep, move)
  const segments = [];
  if (scheduledHours > 0) {
    segments.push({ value: scheduledHours, color: accent });
  }
  if (sleepHours && sleepHours > 0) {
    segments.push({ value: sleepHours, color: success });
  }
  if (moveHours && moveHours > 0) {
    segments.push({ value: moveHours, color: deltaDown });
  }

  return (
    <Card>
      <Stack gap={12}>
        <Text variant="h2">Time</Text>
        <Stack gap={8}>
          <Row justify="space-between" align="center" style={{ flexWrap: 'wrap' }}>
            <Text variant="body">{Math.round(scheduledHours)}h scheduled</Text>
            {sleepHours !== undefined && sleepHours > 0 && (
              <Text variant="body" style={{ color: mutedForeground }}>
                {Math.round(sleepHours)}h sleep
              </Text>
            )}
            {moveHours !== undefined && moveHours > 0 && (
              <Text variant="body" style={{ color: mutedForeground }}>
                {Math.round(moveHours)}h move
              </Text>
            )}
            <Text variant="body" style={{ color: mutedForeground }}>
              {Math.round(freeHours)}h free
            </Text>
          </Row>
          <ProgressBar max={totalHours} segments={segments} />
        </Stack>
      </Stack>
    </Card>
  );
}

