/**
 * Spacing Design Tokens
 * Generous whitespace for calm, editorial feel
 */

export const spacing = {
  // Base spacing scale
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
  
  // Layout spacing
  layout: {
    containerPadding: 24,      // Main content padding
    sectionSpacing: 32,        // Space between sections
    cardSpacing: 16,           // Space between cards
    cardPadding: 16,           // Card internal padding
    cardPaddingLarge: 24,      // Large card padding
    gridGap: 8,                // Grid gap
    headerSpacing: 32,         // Header bottom spacing
  },
  
  // Component-specific spacing
  component: {
    statCardMinHeight: 115,
    iconSize: 22,
    iconSizeLarge: 36,
    iconContainer: 22,
    iconContainerLarge: 36,
  },
} as const;

