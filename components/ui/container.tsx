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
  const backgroundColor = useThemeColor({}, 'background');

  return (
    <View
      style={cn(
        {
          flex: 1,
          backgroundColor,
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

