import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Box, BoxProps } from './Box';
import { spacing } from '../../tokens/spacing';

export interface StackProps extends Omit<BoxProps, 'flexDirection'> {
  direction?: 'vertical' | 'horizontal';
  spacing?: keyof typeof spacing | number;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
}

function getSpacingValue(value: keyof typeof spacing | number | undefined): number {
  if (value === undefined) return 0;
  if (typeof value === 'number') return value;
  return spacing[value];
}

export function Stack({
  children,
  direction = 'vertical',
  spacing: spacingProp,
  align,
  justify,
  style,
  ...boxProps
}: StackProps) {
  const spacingValue = getSpacingValue(spacingProp);
  const flexDirection: ViewStyle['flexDirection'] = direction === 'horizontal' ? 'row' : 'column';
  
  const childrenArray = React.Children.toArray(children);
  
  return (
    <Box
      flexDirection={flexDirection}
      alignItems={align}
      justifyContent={justify}
      style={style}
      {...boxProps}
    >
      {React.Children.map(childrenArray, (child, index) => {
        if (index === childrenArray.length - 1 || spacingValue === 0) {
          return child;
        }
        
        return (
          <View key={index} style={{ marginBottom: direction === 'vertical' ? spacingValue : 0, marginRight: direction === 'horizontal' ? spacingValue : 0 }}>
            {child}
          </View>
        );
      })}
    </Box>
  );
}

