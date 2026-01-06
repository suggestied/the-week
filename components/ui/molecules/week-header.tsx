import React from 'react';
import { View } from 'react-native';
import { Text } from '../text';
import { Stack } from '../stack';
import type { WeekTitle } from '@/store/schemas/week';
import { formatWeekRange } from '@/lib/utils/week';

export interface WeekHeaderProps {
  title: WeekTitle | null;
  weekStart: string;
  weekEnd: string;
  summary?: string;
}

export function WeekHeader({ title, weekStart, weekEnd, summary }: WeekHeaderProps) {
  const startDate = new Date(weekStart);
  const endDate = new Date(weekEnd);
  const weekRange = formatWeekRange(startDate, endDate);

  return (
    <Stack gap={8}>
      {title && <Text variant="h1">{title}</Text>}
      <Text variant="muted">{weekRange}</Text>
      {summary && <Text variant="body">{summary}</Text>}
    </Stack>
  );
}

