/**
 * Theme - Backwards compatible export
 * Re-exports design tokens for backwards compatibility
 * New code should import directly from design-system/tokens
 */

import { typography as typographyTokens } from '../design-system/tokens/typography';
import { spacing as spacingTokens } from '../design-system/tokens/spacing';
import { colors as colorTokens } from '../design-system/tokens/colors';
import { layout as layoutTokens } from '../design-system/tokens/layout';

// Seasonal muted accent colors (for backwards compatibility)
const seasonalAccents = colorTokens.accent.seasonal;

export const theme = {
  colors: {
    background: colorTokens.surface.background,
    cardBackground: colorTokens.surface.card,
    cardBackgroundElevated: colorTokens.surface.cardElevated,
    text: colorTokens.text.primary,
    textSecondary: colorTokens.text.secondary,
    textTertiary: colorTokens.text.tertiary,
    accent: colorTokens.accent.base,
    accentBright: colorTokens.accent.bright,
    border: colorTokens.border.default,
    borderLight: colorTokens.border.light,
    deltaPositive: colorTokens.semantic.positive,
    deltaPositiveBright: colorTokens.semantic.positiveBright,
    deltaNegative: colorTokens.semantic.negative,
    deltaNegativeBright: colorTokens.semantic.negativeBright,
    gradientStart: colorTokens.gradient.start,
    gradientEnd: colorTokens.gradient.end,
  },
  spacing: {
    xs: spacingTokens.xs,
    sm: spacingTokens.sm,
    md: spacingTokens.md,
    lg: spacingTokens.lg,
    xl: spacingTokens.xl,
    xxl: spacingTokens.xxl,
  },
  borderRadius: layoutTokens.borderRadius,
  typography: {
    hero: typographyTokens.headline.large,
    title: typographyTokens.headline.medium,
    titleSmall: typographyTokens.title.large,
    subtitle: typographyTokens.title.regular,
    body: typographyTokens.body.regular,
    bodyMedium: typographyTokens.body.medium,
    caption: typographyTokens.caption.regular,
    small: typographyTokens.caption.small,
    tiny: typographyTokens.caption.tiny,
  },
  shadows: layoutTokens.shadows,
  animation: {
    fast: 150,
    normal: 250,
    slow: 350,
    verySlow: 500,
    easing: {
      easeInOut: 'ease-in-out',
      easeOut: 'ease-out',
      easeIn: 'ease-in',
    },
  },
} as const;
