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
      <Stack gap={16}>
        <Text variant="h2">Time</Text>
        <Stack gap={12}>
          <Text variant="h1">{Math.round(freeHours)}h free</Text>
          <ProgressBar max={totalHours} segments={segments} />
          <Row gap={16} align="center" style={{ flexWrap: 'wrap' }}>
            {scheduledHours > 0 && (
              <Row gap={8} align="center">
                <View
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    backgroundColor: accent,
                  }}
                />
                <Text variant="body" style={{ fontSize: 14 }}>
                  {Math.round(scheduledHours)}h scheduled
                </Text>
              </Row>
            )}
            {sleepHours !== undefined && sleepHours > 0 && (
              <Row gap={8} align="center">
                <View
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    backgroundColor: success,
                  }}
                />
                <Text variant="body" style={{ fontSize: 14 }}>
                  {Math.round(sleepHours)}h sleep
                </Text>
              </Row>
            )}
            {moveHours !== undefined && moveHours > 0 && (
              <Row gap={8} align="center">
                <View
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    backgroundColor: deltaDown,
                  }}
                />
                <Text variant="body" style={{ fontSize: 14 }}>
                  {Math.round(moveHours)}h move
                </Text>
              </Row>
            )}
          </Row>
        </Stack>
      </Stack>
    </Card>
  );
}

