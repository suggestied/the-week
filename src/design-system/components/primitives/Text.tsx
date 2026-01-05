import React from 'react';
import { Text as RNText, TextStyle, StyleSheet } from 'react-native';
import { typography } from '../../tokens/typography';
import { colors } from '../../tokens/colors';

export type TextVariant = 'headline' | 'body' | 'caption' | 'title';
export type TextSize = 'display' | 'large' | 'medium' | 'small' | 'regular' | 'tiny';

export interface TextProps {
  children: React.ReactNode;
  variant?: TextVariant;
  size?: TextSize;
  color?: 'primary' | 'secondary' | 'tertiary' | string;
  align?: TextStyle['textAlign'];
  weight?: TextStyle['fontWeight'];
  style?: TextStyle;
  numberOfLines?: number;
}

function getTypographyStyle(variant: TextVariant, size: TextSize) {
  if (variant === 'headline') {
    if (size === 'display') return typography.headline.display;
    if (size === 'large') return typography.headline.large;
    if (size === 'medium') return typography.headline.medium;
    return typography.headline.small;
  }
  
  if (variant === 'body') {
    if (size === 'large') return typography.body.large;
    if (size === 'small') return typography.body.small;
    if (size === 'medium') return typography.body.medium;
    return typography.body.regular;
  }
  
  if (variant === 'caption') {
    if (size === 'tiny') return typography.caption.tiny;
    if (size === 'small') return typography.caption.small;
    return typography.caption.regular;
  }
  
  if (variant === 'title') {
    if (size === 'large') return typography.title.large;
    return typography.title.regular;
  }
  
  return typography.body.regular;
}

function getColorValue(color: 'primary' | 'secondary' | 'tertiary' | string | undefined): string {
  if (!color) return colors.text.primary;
  if (color === 'primary') return colors.text.primary;
  if (color === 'secondary') return colors.text.secondary;
  if (color === 'tertiary') return colors.text.tertiary;
  return color;
}

export function Text({
  children,
  variant = 'body',
  size = 'regular',
  color,
  align,
  weight,
  style,
  numberOfLines,
}: TextProps) {
  const typographyStyle = getTypographyStyle(variant, size);
  const colorValue = getColorValue(color);
  
  const computedStyle: TextStyle = {
    ...typographyStyle,
    color: colorValue,
    textAlign: align,
    fontWeight: weight || typographyStyle.fontWeight,
  };

  return (
    <RNText style={[computedStyle, style]} numberOfLines={numberOfLines}>
      {children}
    </RNText>
  );
}

