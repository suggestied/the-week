import React from 'react';
import { Stack, StackProps } from '../primitives/Stack';
import { spacing } from '../../tokens/spacing';

export interface SectionProps extends StackProps {
  header?: React.ReactNode;
}

export function Section({ header, children, spacing: spacingProp = spacing.xl, ...stackProps }: SectionProps) {
  return (
    <Stack spacing={spacingProp} {...stackProps}>
      {header && header}
      {children}
    </Stack>
  );
}

