import React from 'react';
import { Text, TextProps } from '../primitives/Text';

export interface HeadlineProps extends Omit<TextProps, 'variant'> {
  size?: 'display' | 'large' | 'medium' | 'small';
}

export function Headline({ size = 'medium', ...props }: HeadlineProps) {
  return <Text variant="headline" size={size} {...props} />;
}

