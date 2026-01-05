import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { spacing } from '../../tokens/spacing';

export interface GridProps {
  children: React.ReactNode;
  columns?: 2 | 3;
  gap?: keyof typeof spacing | number;
  style?: ViewStyle;
}

function getSpacingValue(value: keyof typeof spacing | number | undefined): number {
  if (value === undefined) return spacing.layout.gridGap;
  if (typeof value === 'number') return value;
  return spacing[value];
}

export function Grid({ children, columns = 2, gap, style }: GridProps) {
  const gapValue = getSpacingValue(gap);
  const columnWidth = columns === 2 ? '50%' : '33.333%';
  
  const childrenArray = React.Children.toArray(children);
  
  return (
    <View style={[styles.container, { marginHorizontal: -gapValue / 2 }, style]}>
      {React.Children.map(childrenArray, (child, index) => (
        <View key={index} style={[styles.item, { width: columnWidth, padding: gapValue / 2 }]}>
          {child}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    // Width and padding set dynamically
  },
});

