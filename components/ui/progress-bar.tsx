import React from 'react';
import { View, ViewProps } from 'react-native';
import { useThemeColor } from '@/components/Themed';
import { cn } from '@/lib/cn';

export interface ProgressBarSegment {
  value: number;
  color: string;
}

export interface ProgressBarProps extends ViewProps {
  value: number;
  max: number;
  labelLeft?: string;
  labelRight?: string;
  segments?: ProgressBarSegment[];
  variant?: 'default';
}

export function ProgressBar({
  value,
  max,
  labelLeft,
  labelRight,
  segments,
  variant = 'default',
  style,
  ...props
}: ProgressBarProps) {
  const borderColor = useThemeColor({}, 'border');
  const accent = useThemeColor({}, 'accent');
  const muted = useThemeColor({}, 'muted');

  // If segments provided, use multi-segment mode
  if (segments && segments.length > 0) {
    let cumulativeLeft = 0;
    
    return (
      <View style={cn({ width: '100%' }, style)} {...props}>
        <View
          style={{
            height: 8,
            backgroundColor: muted + '40',
            borderRadius: 4,
            overflow: 'hidden',
            flexDirection: 'row',
          }}
        >
          {segments.map((segment, index) => {
            const percentage = Math.min(Math.max((segment.value / max) * 100, 0), 100);
            const left = cumulativeLeft;
            cumulativeLeft += percentage;
            
            return (
              <View
                key={index}
                style={{
                  position: 'absolute',
                  left: `${left}%`,
                  height: '100%',
                  width: `${percentage}%`,
                  backgroundColor: segment.color,
                }}
              />
            );
          })}
        </View>
      </View>
    );
  }

  // Single value mode (original)
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <View style={cn({ width: '100%' }, style)} {...props}>
      {(labelLeft || labelRight) && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 4,
          }}
        >
          {labelLeft && (
            <View style={{ flex: 1 }}>
              {/* Label will be rendered by parent if needed */}
            </View>
          )}
          {labelRight && (
            <View style={{ flex: 1, alignItems: 'flex-end' }}>
              {/* Label will be rendered by parent if needed */}
            </View>
          )}
        </View>
      )}
      <View
        style={{
          height: 8,
          backgroundColor: muted + '40',
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            height: '100%',
            width: `${percentage}%`,
            backgroundColor: accent,
            borderRadius: 4,
          }}
        />
      </View>
    </View>
  );
}

