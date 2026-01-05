import React from 'react';
import { Text, TextProps } from '../primitives/Text';

export interface BodyProps extends Omit<TextProps, 'variant'> {
  size?: 'large' | 'regular' | 'medium' | 'small';
}

export function Body({ size = 'regular', ...props }: BodyProps) {
  return <Text variant="body" size={size} {...props} />;
}

