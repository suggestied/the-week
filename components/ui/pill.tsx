import React from 'react';
import { View, ViewProps, Text, StyleSheet } from 'react-native';
import { useThemeColor } from '@/components/Themed';
import { cn } from '@/lib/cn';

export type PillVariant = 'neutral' | 'accent' | 'deltaUp' | 'deltaDown';

export interface PillProps extends ViewProps {
  variant?: PillVariant;
  children: React.ReactNode;
}

export function Pill({ variant = 'neutral', style, children, ...props }: PillProps) {
  const accent = useThemeColor({}, 'accent');
  const borderColor = useThemeColor({}, 'border');
  const deltaUp = useThemeColor({}, 'deltaUp');
  const deltaDown = useThemeColor({}, 'deltaDown');
  const textColor = useThemeColor({}, 'text');
  const mutedForeground = useThemeColor({}, 'mutedForeground');

  const variantStyles: Record<PillVariant, ViewProps['style']> = {
    neutral: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: borderColor,
    },
    accent: {
      backgroundColor: accent,
    },
    deltaUp: {
      backgroundColor: deltaUp + '20',
      borderWidth: 1,
      borderColor: deltaUp + '40',
    },
    deltaDown: {
      backgroundColor: deltaDown + '20',
      borderWidth: 1,
      borderColor: deltaDown + '40',
    },
  };

  const textColors: Record<PillVariant, string> = {
    neutral: textColor,
    accent: '#ffffff',
    deltaUp: deltaUp,
    deltaDown: deltaDown,
  };

  return (
    <View
      style={cn(
        {
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 16,
          alignSelf: 'flex-start',
        },
        variantStyles[variant],
        style
      )}
      {...props}
    >
      <Text
        style={{
          color: textColors[variant],
          fontSize: 14,
          fontWeight: '500',
        }}
      >
        {children}
      </Text>
    </View>
  );
}

