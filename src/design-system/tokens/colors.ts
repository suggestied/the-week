/**
 * Color Design Tokens
 * Semantic color system with brand-aligned values
 * Matte black, off-white text, muted seasonal accents
 */

// Seasonal muted accent colors
const seasonalAccents = {
  deepBlue: '#5A7A8A',
  forestGreen: '#6B8B6B',
  clay: '#9A7A6B',
  burgundy: '#8B6B7A',
} as const;

export const colors = {
  // Text colors
  text: {
    primary: '#F8F8F8',      // Off-white / warm white
    secondary: '#A5A5A5',    // Muted text
    tertiary: '#6B6B6B',     // Very muted text
  },
  
  // Surface colors
  surface: {
    background: '#0A0A0A',           // Matte black
    card: '#151515',                 // Card background
    cardElevated: '#1C1C1C',         // Elevated card background
  },
  
  // Border colors
  border: {
    default: '#252525',              // Default border
    light: '#1F1F1F',                // Light border
  },
  
  // Accent colors
  accent: {
    base: seasonalAccents.deepBlue,  // Default accent (deep blue)
    bright: '#7A9AAA',               // Brighter accent variant
    seasonal: seasonalAccents,       // Seasonal accent options
  },
  
  // Semantic colors (deltas, status, etc.)
  semantic: {
    positive: '#7FA082',             // Muted green
    positiveBright: '#91B994',       // Brighter green
    negative: '#A88686',             // Muted red
    negativeBright: '#BC9A9A',       // Brighter red
  },
  
  // Gradient colors
  gradient: {
    start: '#1A1A1A',
    end: '#0F0F0F',
  },
} as const;

