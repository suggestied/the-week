import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { colors } from '../../tokens/colors';
import { spacing } from '../../tokens/spacing';
import { layout } from '../../tokens/layout';

export interface BoxProps {
  children?: React.ReactNode;
  padding?: keyof typeof spacing | number;
  paddingHorizontal?: keyof typeof spacing | number;
  paddingVertical?: keyof typeof spacing | number;
  paddingTop?: keyof typeof spacing | number;
  paddingBottom?: keyof typeof spacing | number;
  paddingLeft?: keyof typeof spacing | number;
  paddingRight?: keyof typeof spacing | number;
  margin?: keyof typeof spacing | number;
  marginHorizontal?: keyof typeof spacing | number;
  marginVertical?: keyof typeof spacing | number;
  marginTop?: keyof typeof spacing | number;
  marginBottom?: keyof typeof spacing | number;
  marginLeft?: keyof typeof spacing | number;
  marginRight?: keyof typeof spacing | number;
  backgroundColor?: keyof typeof colors.surface | string;
  borderRadius?: keyof typeof layout.borderRadius | number;
  borderWidth?: number;
  borderColor?: keyof typeof colors.border | string;
  width?: ViewStyle['width'];
  height?: ViewStyle['height'];
  flex?: ViewStyle['flex'];
  flexDirection?: ViewStyle['flexDirection'];
  alignItems?: ViewStyle['alignItems'];
  justifyContent?: ViewStyle['justifyContent'];
  style?: ViewStyle;
}

function getSpacingValue(value: keyof typeof spacing | number | undefined): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value === 'number') return value;
  return spacing[value];
}

function getColorValue(value: keyof typeof colors.surface | keyof typeof colors.border | string | undefined): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value === 'string' && value in colors.surface) {
    return colors.surface[value as keyof typeof colors.surface];
  }
  if (typeof value === 'string' && value in colors.border) {
    return colors.border[value as keyof typeof colors.border];
  }
  return value;
}

function getBorderRadiusValue(value: keyof typeof layout.borderRadius | number | undefined): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value === 'number') return value;
  return layout.borderRadius[value];
}

export function Box({
  children,
  padding,
  paddingHorizontal,
  paddingVertical,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  margin,
  marginHorizontal,
  marginVertical,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  backgroundColor,
  borderRadius,
  borderWidth,
  borderColor,
  width,
  height,
  flex,
  flexDirection,
  alignItems,
  justifyContent,
  style,
}: BoxProps) {
  const computedStyle: ViewStyle = {
    padding: getSpacingValue(padding),
    paddingHorizontal: getSpacingValue(paddingHorizontal),
    paddingVertical: getSpacingValue(paddingVertical),
    paddingTop: getSpacingValue(paddingTop),
    paddingBottom: getSpacingValue(paddingBottom),
    paddingLeft: getSpacingValue(paddingLeft),
    paddingRight: getSpacingValue(paddingRight),
    margin: getSpacingValue(margin),
    marginHorizontal: getSpacingValue(marginHorizontal),
    marginVertical: getSpacingValue(marginVertical),
    marginTop: getSpacingValue(marginTop),
    marginBottom: getSpacingValue(marginBottom),
    marginLeft: getSpacingValue(marginLeft),
    marginRight: getSpacingValue(marginRight),
    backgroundColor: getColorValue(backgroundColor as any),
    borderRadius: getBorderRadiusValue(borderRadius),
    borderWidth,
    borderColor: getColorValue(borderColor as any),
    width,
    height,
    flex,
    flexDirection,
    alignItems,
    justifyContent,
  };

  // Remove undefined values
  Object.keys(computedStyle).forEach(key => {
    if (computedStyle[key as keyof ViewStyle] === undefined) {
      delete computedStyle[key as keyof ViewStyle];
    }
  });

  return <View style={[computedStyle, style]}>{children}</View>;
}

