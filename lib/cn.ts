import { StyleSheet, TextStyle, ViewStyle } from 'react-native';

type Style = ViewStyle | TextStyle;

/**
 * Combines multiple style objects into one, filtering out falsy values
 * Similar to clsx/tailwind-merge but for React Native
 */
export function cn(...styles: (Style | false | null | undefined)[]): Style {
  return StyleSheet.flatten(styles.filter(Boolean) as Style[]);
}
