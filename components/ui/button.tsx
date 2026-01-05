import React from 'react';
import {
  Pressable,
  PressableProps,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useThemeColor } from '@/components/Themed';
import { cn } from '@/lib/cn';

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  variant?: 'primary' | 'ghost';
  children: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
}

export function Button({
  variant = 'primary',
  style,
  children,
  loading = false,
  disabled = false,
  ...props
}: ButtonProps) {
  const tint = useThemeColor({}, 'tint');
  const textColor = useThemeColor({}, 'text');
  const backgroundColor = useThemeColor({}, 'background');

  const isDisabled = disabled || loading;

  const variantStyles = {
    primary: {
      backgroundColor: tint,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 8,
    },
    ghost: {
      backgroundColor: 'transparent',
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: useThemeColor({}, 'border'),
    },
  };

  const textStyles = {
    primary: {
      color: '#ffffff',
      fontWeight: '600' as const,
      fontSize: 16,
    },
    ghost: {
      color: textColor,
      fontWeight: '600' as const,
      fontSize: 16,
    },
  };

  return (
    <Pressable
      style={({ pressed }) =>
        cn(
          variantStyles[variant],
          {
            opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
          },
          style
        )
      }
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#ffffff' : textColor}
          size="small"
        />
      ) : (
        <Text style={textStyles[variant]}>{children}</Text>
      )}
    </Pressable>
  );
}

