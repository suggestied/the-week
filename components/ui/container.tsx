import React from 'react';
import { View, ViewProps } from 'react-native';
import { useThemeColor } from '@/components/Themed';
import { cn } from '@/lib/cn';

const SCREEN_PADDING = 16;

export interface ContainerProps extends ViewProps {
  maxWidth?: number;
}

export function Container({
  style,
  children,
  ...props
}: ContainerProps) {
  return (
    <View
      style={cn(
        {
          flex: 1,
          paddingHorizontal: SCREEN_PADDING,
          paddingVertical: SCREEN_PADDING,
        },
        style
      )}
      {...props}
    >
      {children}
    </View>
  );
}

