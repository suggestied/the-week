import React from 'react';
import { View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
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
  screenTimeHours?: number;
  commuteHours?: number;
  freeHours: number;
  hasData: boolean;
  compact?: boolean;
}

export function TimeCard({ scheduledHours, sleepHours, moveHours, screenTimeHours, commuteHours, freeHours, hasData, compact = false }: TimeCardProps) {
  const mutedForeground = useThemeColor({}, 'mutedForeground');
  const accent = useThemeColor({}, 'accent');
  const success = useThemeColor({}, 'success');
  const deltaDown = useThemeColor({}, 'deltaDown'); // Red for move
  const warning = useThemeColor({}, 'warning'); // Orange/amber for screen time
  const muted = useThemeColor({}, 'muted'); // Gray for commute

  if (!hasData) {
    if (compact) {
      return null;
    }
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
  
  // Build segments for progress bar (logical order: sleep, commute, scheduled, move, screen time)
  const segments = [];
  if (sleepHours && sleepHours > 0) {
    segments.push({ value: sleepHours, color: success });
  }
  if (commuteHours && commuteHours > 0) {
    segments.push({ value: commuteHours, color: muted });
  }
  if (scheduledHours > 0) {
    segments.push({ value: scheduledHours, color: accent });
  }
  if (moveHours && moveHours > 0) {
    segments.push({ value: moveHours, color: deltaDown });
  }
  if (screenTimeHours && screenTimeHours > 0) {
    segments.push({ value: screenTimeHours, color: warning });
  }

  if (compact) {
    // Compact version: just progress bar and hour indicators, no header or card wrapper
    return (
      <Stack gap={12}>
        <ProgressBar max={totalHours} segments={segments} />
        <Row gap={16} align="center" style={{ flexWrap: 'wrap' }}>
          {sleepHours !== undefined && sleepHours > 0 && (
            <Row gap={6} align="center">
              <FontAwesome name="bed" size={16} color={success} />
              <Text variant="body" style={{ fontSize: 14 }}>
                {Math.round(sleepHours)}h
              </Text>
            </Row>
          )}
          {commuteHours !== undefined && commuteHours > 0 && (
            <Row gap={6} align="center">
              <FontAwesome name="car" size={16} color={muted} />
              <Text variant="body" style={{ fontSize: 14 }}>
                {Math.round(commuteHours)}h
              </Text>
            </Row>
          )}
          {scheduledHours > 0 && (
            <Row gap={6} align="center">
              <FontAwesome name="briefcase" size={16} color={accent} />
              <Text variant="body" style={{ fontSize: 14 }}>
                {Math.round(scheduledHours)}h
              </Text>
            </Row>
          )}
          {moveHours !== undefined && moveHours > 0 && (
            <Row gap={6} align="center">
              <FontAwesome name="heart" size={16} color={deltaDown} />
              <Text variant="body" style={{ fontSize: 14 }}>
                {Math.round(moveHours)}h
              </Text>
            </Row>
          )}
          {screenTimeHours !== undefined && screenTimeHours > 0 && (
            <Row gap={6} align="center">
              <FontAwesome name="mobile-phone" size={18} color={warning} />
              <Text variant="body" style={{ fontSize: 14 }}>
                {Math.round(screenTimeHours)}h
              </Text>
            </Row>
          )}
        </Row>
      </Stack>
    );
  }

  return (
    <Card>
      <Stack gap={16}>
        <Row gap={8} align="center">
          <FontAwesome name="clock-o" size={20} color={accent} />
          <Text variant="h2">Time</Text>
        </Row>
        <Stack gap={12}>
          <Text variant="h1">{Math.round(freeHours)}h free</Text>
          <ProgressBar max={totalHours} segments={segments} />
          <Row gap={16} align="center" style={{ flexWrap: 'wrap' }}>
            {sleepHours !== undefined && sleepHours > 0 && (
              <Row gap={6} align="center">
                <FontAwesome name="bed" size={16} color={success} />
                <Text variant="body" style={{ fontSize: 14 }}>
                  {Math.round(sleepHours)}h
                </Text>
              </Row>
            )}
            {commuteHours !== undefined && commuteHours > 0 && (
              <Row gap={6} align="center">
                <FontAwesome name="car" size={16} color={muted} />
                <Text variant="body" style={{ fontSize: 14 }}>
                  {Math.round(commuteHours)}h
                </Text>
              </Row>
            )}
            {scheduledHours > 0 && (
              <Row gap={6} align="center">
                <FontAwesome name="briefcase" size={16} color={accent} />
                <Text variant="body" style={{ fontSize: 14 }}>
                  {Math.round(scheduledHours)}h
                </Text>
              </Row>
            )}
            {moveHours !== undefined && moveHours > 0 && (
              <Row gap={6} align="center">
                <FontAwesome name="heart" size={16} color={deltaDown} />
                <Text variant="body" style={{ fontSize: 14 }}>
                  {Math.round(moveHours)}h
                </Text>
              </Row>
            )}
            {screenTimeHours !== undefined && screenTimeHours > 0 && (
              <Row gap={6} align="center">
                <FontAwesome name="mobile-phone" size={18} color={warning} />
                <Text variant="body" style={{ fontSize: 14 }}>
                  {Math.round(screenTimeHours)}h
                </Text>
              </Row>
            )}
          </Row>
        </Stack>
      </Stack>
    </Card>
  );
}

