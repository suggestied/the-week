/**
 * Layout Design Tokens
 * Content constraints, container widths, grid systems
 */

export const layout = {
  // Content max widths
  maxWidth: {
    content: 600,        // Main content max width
    card: 400,           // Card max width
    compact: 400,        // Compact card width
  },
  
  // Container padding
  container: {
    padding: 24,         // Standard container padding
    paddingBottom: 64,   // Scrollable content bottom padding (xl + lg)
  },
  
  // Grid system
  grid: {
    columns: {
      two: '50%',        // Two column layout
      three: '33.333%',  // Three column layout
    },
    gap: 8,              // Grid gap
  },
  
  // Border radius
  borderRadius: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
    full: 9999,
  },
  
  // Shadows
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
} as const;

