import React from 'react';
import { Text, TextProps } from '../primitives/Text';

export interface CaptionProps extends Omit<TextProps, 'variant'> {
  size?: 'regular' | 'small' | 'tiny';
}

export function Caption({ size = 'regular', ...props }: CaptionProps) {
  return <Text variant="caption" size={size} {...props} />;
}

