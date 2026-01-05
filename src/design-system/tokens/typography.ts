/**
 * Typography Design Tokens
 * Brand-aligned: Nike-level confidence × Spotify Wrapped clarity
 * Editorial headlines, clear body text, minimal captions
 */

export const typography = {
  // Base font sizes (in pixels)
  fontSize: {
    display: 42,      // Large editorial headlines
    headlineLarge: 36, // Hero headlines
    headlineMedium: 32, // Main headlines
    headlineSmall: 28,  // Sub-headlines
    title: 24,        // Titles
    subtitle: 20,     // Subtitles
    bodyLarge: 18,    // Large body text
    body: 16,         // Regular body text
    bodyMedium: 15,   // Medium body text
    bodySmall: 14,    // Small body text
    caption: 13,      // Captions
    small: 12,        // Small text
    tiny: 11,         // Tiny text
  },
  
  // Line heights (multipliers)
  lineHeight: {
    tight: 1.2,       // Headlines
    normal: 1.5,      // Body text
    relaxed: 1.6,     // Large body text
  },
  
  // Letter spacing
  letterSpacing: {
    tight: -1,        // Large headlines
    normal: -0.5,     // Headlines
    loose: -0.3,      // Titles
    body: 0,          // Body text
    wide: 0.1,        // Captions
    wider: 0.2,       // Small text
  },
  
  // Font weights
  fontWeight: {
    bold: '700' as const,
    semibold: '600' as const,
    medium: '500' as const,
    regular: '400' as const,
  },
  
  // Typography variants - semantic combinations
  headline: {
    display: {
      fontSize: 42,
      lineHeight: 50,
      letterSpacing: -1,
      fontWeight: '700' as const,
    },
    large: {
      fontSize: 36,
      lineHeight: 44,
      letterSpacing: -0.8,
      fontWeight: '700' as const,
    },
    medium: {
      fontSize: 32,
      lineHeight: 38,
      letterSpacing: -0.6,
      fontWeight: '700' as const,
    },
    small: {
      fontSize: 28,
      lineHeight: 34,
      letterSpacing: -0.4,
      fontWeight: '700' as const,
    },
  },
  
  body: {
    large: {
      fontSize: 18,
      lineHeight: 26,
      letterSpacing: -0.2,
      fontWeight: '400' as const,
    },
    regular: {
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: 0,
      fontWeight: '400' as const,
    },
    medium: {
      fontSize: 15,
      lineHeight: 22,
      letterSpacing: 0,
      fontWeight: '500' as const,
    },
    small: {
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0.1,
      fontWeight: '400' as const,
    },
  },
  
  caption: {
    regular: {
      fontSize: 13,
      lineHeight: 20,
      letterSpacing: 0.1,
      fontWeight: '400' as const,
    },
    small: {
      fontSize: 12,
      lineHeight: 18,
      letterSpacing: 0.15,
      fontWeight: '400' as const,
    },
    tiny: {
      fontSize: 11,
      lineHeight: 16,
      letterSpacing: 0.2,
      fontWeight: '400' as const,
    },
  },
  
  title: {
    large: {
      fontSize: 24,
      lineHeight: 30,
      letterSpacing: -0.2,
      fontWeight: '600' as const,
    },
    regular: {
      fontSize: 20,
      lineHeight: 26,
      letterSpacing: -0.1,
      fontWeight: '600' as const,
    },
  },
} as const;

