import React from 'react';
import {
  View,
  ViewProps,
  Pressable,
  PressableProps,
  StyleSheet,
} from 'react-native';
import { useThemeColor } from '@/components/Themed';
import { cn } from '@/lib/cn';

export interface CardProps extends ViewProps {
  variant?: 'default' | 'pressable';
  onPress?: PressableProps['onPress'];
}

export function Card({
  variant = 'default',
  style,
  children,
  onPress,
  ...props
}: CardProps) {
  const backgroundColor = useThemeColor({}, 'card');
  const borderColor = useThemeColor({}, 'border');

  const cardStyle = cn(
    {
      backgroundColor,
      borderRadius: 12,
      borderWidth: 1,
      borderColor,
      padding: 16,
      flexGrow: 1,
    },
    style
  );

  if (variant === 'pressable' && onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          cardStyle,
          pressed && { opacity: 0.7 },
        ]}
        {...(props as PressableProps)}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View style={cardStyle} {...props}>
      {children}
    </View>
  );
}

