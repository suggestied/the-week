import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { useThemeColor } from '@/components/Themed';
import { cn } from '@/lib/cn';

type TextVariant = 'title' | 'h1' | 'h2' | 'body' | 'muted' | 'mono';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
}

const variantStyles: Record<TextVariant, RNTextProps['style']> = {
  title: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
  },
  h1: {
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 36,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 32,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  muted: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    opacity: 0.6,
  },
  mono: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    fontFamily: 'monospace',
  },
};

export function Text({ variant = 'body', style, ...props }: TextProps) {
  const color = useThemeColor({}, 'text');

  return (
    <RNText
      style={[variantStyles[variant], { color }, style]}
      {...props}
    />
  );
}

