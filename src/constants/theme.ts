/**
 * Premium minimal design theme
 * Matte black, off-white text, muted accent
 */
export const theme = {
  colors: {
    background: '#0A0A0A', // Matte black
    cardBackground: '#1A1A1A', // Slightly lighter black
    text: '#F5F5F5', // Off-white
    textSecondary: '#B0B0B0', // Muted text
    accent: '#6B6B6B', // Muted gray accent
    border: '#2A2A2A', // Subtle border
    deltaPositive: '#7A9E7E', // Muted green
    deltaNegative: '#9E7A7A', // Muted red
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
  },
  typography: {
    title: {
      fontSize: 28,
      fontWeight: '700' as const,
      lineHeight: 34,
    },
    subtitle: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 24,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    caption: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 18,
    },
    small: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 16,
    },
  },
} as const;

