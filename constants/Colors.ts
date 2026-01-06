const tintColorLight = '#2f95dc';
const tintColorDark = '#fff';

export default {
  light: {
    text: '#000',
    background: '#fff',
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
    // UI system colors
    border: '#e5e7eb',
    card: '#ffffff',
    muted: '#6b7280',
    mutedForeground: '#9ca3af',
    accent: tintColorLight,
    destructive: '#ef4444',
    success: '#10b981',
    warning: '#f59e0b',
    deltaUp: '#10b981',
    deltaDown: '#ef4444',
  },
  dark: {
    text: '#fff',
    background: '#000',
    tint: tintColorDark,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorDark,
    // UI system colors
    border: '#2c2c2e', // Neutral dark gray, no blue tint
    card: '#1c1c1e', // Matches tab bar background in dark mode
    muted: '#9ca3af',
    mutedForeground: '#6b7280',
    accent: tintColorDark,
    destructive: '#ef4444',
    success: '#10b981',
    warning: '#f59e0b',
    deltaUp: '#10b981',
    deltaDown: '#ef4444',
  },
} as const;
