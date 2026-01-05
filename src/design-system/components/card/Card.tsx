import React from 'react';
import { Pressable, PressableProps, ViewStyle } from 'react-native';
import { Box, BoxProps } from '../primitives/Box';
import { colors } from '../../tokens/colors';
import { spacing } from '../../tokens/spacing';
import { layout } from '../../tokens/layout';

export type CardVariant = 'default' | 'elevated' | 'outlined';

export interface CardProps extends Omit<BoxProps, 'backgroundColor' | 'borderRadius' | 'borderWidth' | 'borderColor'> {
  variant?: CardVariant;
  pressable?: boolean;
  onPress?: PressableProps['onPress'];
  pressedStyle?: ViewStyle;
}

function getCardStyles(variant: CardVariant) {
  const baseStyles = {
    borderRadius: layout.borderRadius.md,
    padding: spacing.layout.cardPadding,
  };

  switch (variant) {
    case 'elevated':
      return {
        ...baseStyles,
        backgroundColor: colors.surface.cardElevated,
        borderWidth: 1,
        borderColor: colors.border.light,
      };
    case 'outlined':
      return {
        ...baseStyles,
        backgroundColor: colors.surface.card,
        borderWidth: 1,
        borderColor: colors.border.default,
      };
    default:
      return {
        ...baseStyles,
        backgroundColor: colors.surface.card,
        borderWidth: 1,
        borderColor: colors.border.light,
      };
  }
}

export function Card({
  children,
  variant = 'default',
  pressable = false,
  onPress,
  pressedStyle,
  style,
  ...boxProps
}: CardProps) {
  const cardStyles = getCardStyles(variant);
  
  if (pressable && onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          cardStyles,
          pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] },
          pressed && pressedStyle,
          style,
        ]}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <Box
      style={[cardStyles, style]}
      {...boxProps}
    >
      {children}
    </Box>
  );
}

// Sub-components for composable card structure
Card.Header = function CardHeader({ children, ...props }: BoxProps) {
  return (
    <Box marginBottom={spacing.md} {...props}>
      {children}
    </Box>
  );
};

Card.Content = function CardContent({ children, ...props }: BoxProps) {
  return (
    <Box {...props}>
      {children}
    </Box>
  );
};

Card.Footer = function CardFooter({ children, ...props }: BoxProps) {
  return (
    <Box
      paddingTop={spacing.lg}
      borderTopWidth={1}
      borderColor="light"
      alignItems="center"
      {...props}
    >
      {children}
    </Box>
  );
};

