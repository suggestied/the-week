import React from 'react';
import { Card } from '../card';
import { Text } from '../text';
import { Stack } from '../stack';
import type { WeekHighlight } from '@/store/schemas/week';

export interface HighlightCardProps {
  highlight: WeekHighlight | null;
}

export function HighlightCard({ highlight }: HighlightCardProps) {
  if (!highlight) {
    return null;
  }

  return (
    <Card>
      <Stack gap={8}>
        <Text variant="h2">Week Highlight</Text>
        <Text variant="body">{highlight.label}</Text>
        <Text variant="body" style={{ fontWeight: '600' }}>
          {highlight.value}
        </Text>
      </Stack>
    </Card>
  );
}

