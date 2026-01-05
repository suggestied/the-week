import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { useThemeColor } from '@/components/Themed';
import { cn } from '@/lib/cn';

export interface DividerProps extends ViewProps {
  orientation?: 'horizontal' | 'vertical';
}

export function Divider({
  orientation = 'horizontal',
  style,
  ...props
}: DividerProps) {
  const borderColor = useThemeColor({}, 'border');

  const dividerStyle = cn(
    {
      backgroundColor: borderColor,
    },
    orientation === 'horizontal'
      ? {
          height: 1,
          width: '100%',
        }
      : {
          width: 1,
          height: '100%',
        },
    style
  );

  return <View style={dividerStyle} {...props} />;
}

