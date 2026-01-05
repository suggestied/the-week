import React from 'react';
import { View, ViewProps } from 'react-native';
import { cn } from '@/lib/cn';

export interface RowProps extends ViewProps {
  gap?: number;
  gapX?: number;
  gapY?: number;
  align?: 'flex-start' | 'center' | 'flex-end' | 'stretch';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
}

const DEFAULT_GAP = 12;

export function Row({
  style,
  gap = DEFAULT_GAP,
  gapX,
  gapY,
  align = 'center',
  justify = 'flex-start',
  children,
  ...props
}: RowProps) {
  const spacing = gapX ?? gap;

  const childArray = React.Children.toArray(children).filter(Boolean);

  return (
    <View
      style={cn(
        {
          flexDirection: 'row',
          alignItems: align,
          justifyContent: justify,
        },
        style
      )}
      {...props}
    >
      {childArray.map((child, index) => {
        if (!React.isValidElement(child)) return child;

        const isLast = index === childArray.length - 1;
        const marginRight = isLast ? 0 : spacing;

        return (
          <View key={index} style={{ marginRight }}>
            {child}
          </View>
        );
      })}
    </View>
  );
}

