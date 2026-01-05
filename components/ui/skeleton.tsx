import React, { useEffect, useRef } from 'react';
import { View, ViewProps, Animated, StyleSheet } from 'react-native';
import { useThemeColor } from '@/components/Themed';
import { cn } from '@/lib/cn';

export interface SkeletonProps extends ViewProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
}

export function Skeleton({
  style,
  width = '100%',
  height = 20,
  borderRadius = 4,
  ...props
}: SkeletonProps) {
  const backgroundColor = useThemeColor({}, 'background');
  const muted = useThemeColor({}, 'muted');

  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [opacity]);

  return (
    <Animated.View
      style={cn(
        {
          width,
          height,
          borderRadius,
          backgroundColor: muted,
        },
        {
          opacity,
        },
        style
      )}
      {...props}
    />
  );
}

