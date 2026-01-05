import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '@/lib/cn';

export interface StackProps extends ViewProps {
  gap?: number;
  gapX?: number;
  gapY?: number;
}

const DEFAULT_GAP = 16;

export function Stack({
  style,
  gap = DEFAULT_GAP,
  gapX,
  gapY,
  children,
  ...props
}: StackProps) {
  const spacing = gapY ?? gap;

  const childArray = React.Children.toArray(children).filter(Boolean);

  return (
    <View style={cn({ flexDirection: 'column' }, style)} {...props}>
      {childArray.map((child, index) => {
        if (!React.isValidElement(child)) return child;

        const isLast = index === childArray.length - 1;
        const marginBottom = isLast ? 0 : spacing;

        return (
          <View key={index} style={{ marginBottom }}>
            {child}
          </View>
        );
      })}
    </View>
  );
}

