import React from 'react';
import { FontAwesome } from '@expo/vector-icons';
import { useThemeColor } from '@/components/Themed';
import { cn } from '@/lib/cn';

export type IconName = React.ComponentProps<typeof FontAwesome>['name'];

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: any;
}

export function Icon({ name, size = 24, color, style, ...props }: IconProps) {
  const defaultColor = useThemeColor({}, 'text');

  return (
    <FontAwesome
      name={name}
      size={size}
      color={color ?? defaultColor}
      style={style}
      {...props}
    />
  );
}

