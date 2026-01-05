/**
 * Premium minimal design theme
 * Matte black, off-white text, muted accent
 */
export const theme = {
  colors: {
    background: '#0A0A0A', // Matte black
    cardBackground: '#151515', // Slightly lighter black with more depth
    cardBackgroundElevated: '#1C1C1C', // Elevated card background
    text: '#F8F8F8', // Off-white (slightly brighter for better readability)
    textSecondary: '#A5A5A5', // Muted text (optimized contrast)
    textTertiary: '#6B6B6B', // Even more muted
    accent: '#6B6B6B', // Muted gray accent
    accentBright: '#858585', // Brighter accent for highlights
    border: '#252525', // Subtle border (softer)
    borderLight: '#1F1F1F', // Lighter border variant
    deltaPositive: '#7FA082', // Muted green (slightly brighter)
    deltaPositiveBright: '#91B994', // Brighter green
    deltaNegative: '#A88686', // Muted red (slightly brighter)
    deltaNegativeBright: '#BC9A9A', // Brighter red
    gradientStart: '#1A1A1A',
    gradientEnd: '#0F0F0F',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  borderRadius: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
    full: 9999,
  },
  typography: {
    hero: {
      fontSize: 36,
      fontWeight: '700' as const,
      lineHeight: 42,
      letterSpacing: -0.5,
    },
    title: {
      fontSize: 30,
      fontWeight: '700' as const,
      lineHeight: 36,
      letterSpacing: -0.3,
    },
    titleSmall: {
      fontSize: 24,
      fontWeight: '600' as const,
      lineHeight: 30,
      letterSpacing: -0.2,
    },
    subtitle: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 26,
      letterSpacing: -0.1,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 24,
      letterSpacing: 0,
    },
    bodyMedium: {
      fontSize: 15,
      fontWeight: '500' as const,
      lineHeight: 22,
      letterSpacing: 0,
    },
    caption: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 20,
      letterSpacing: 0.1,
    },
    small: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 18,
      letterSpacing: 0.15,
    },
    tiny: {
      fontSize: 11,
      fontWeight: '400' as const,
      lineHeight: 16,
      letterSpacing: 0.2,
    },
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.3,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.4,
      shadowRadius: 4,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.5,
      shadowRadius: 8,
      elevation: 8,
    },
  },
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

