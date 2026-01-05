import React from 'react';
import { ScrollView, ScrollViewProps } from 'react-native';
import { Box, BoxProps } from './Box';
import { spacing } from '../../tokens/spacing';
import { layout } from '../../tokens/layout';

export interface ContainerProps extends BoxProps {
  scrollable?: boolean;
  maxWidth?: keyof typeof layout.maxWidth | number;
  scrollViewProps?: ScrollViewProps;
}

function getMaxWidthValue(value: keyof typeof layout.maxWidth | number | undefined): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value === 'number') return value;
  return layout.maxWidth[value];
}

export function Container({
  children,
  scrollable = false,
  maxWidth,
  padding = spacing.lg,
  paddingBottom = layout.container.paddingBottom,
  scrollViewProps,
  style,
  ...boxProps
}: ContainerProps) {
  const maxWidthValue = getMaxWidthValue(maxWidth);
  
  const containerStyle = {
    width: '100%',
    maxWidth: maxWidthValue,
    alignSelf: 'center' as const,
  };

  if (scrollable) {
    return (
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          containerStyle,
          {
            padding: typeof padding === 'number' ? padding : spacing[padding],
            paddingBottom: typeof paddingBottom === 'number' ? paddingBottom : spacing[paddingBottom as keyof typeof spacing] || layout.container.paddingBottom,
          },
          style,
        ]}
        showsVerticalScrollIndicator={false}
        {...scrollViewProps}
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <Box
      style={[containerStyle, style]}
      padding={padding}
      paddingBottom={paddingBottom}
      {...boxProps}
    >
      {children}
    </Box>
  );
}

