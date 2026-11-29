import { useColorScheme } from "react-native";
import { COLORS, Colors, SPACING, RADIUS, TYPOGRAPHY, SHADOWS, Fonts } from "@/constants/theme";

/**
 * Custom hook to access design tokens, colors, and layout metrics.
 */
export function useTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return {
    isDark,
    colors: COLORS,
    themeColors: isDark ? Colors.dark : Colors.light,
    spacing: SPACING,
    radius: RADIUS,
    typography: TYPOGRAPHY,
    shadows: SHADOWS,
    fonts: Fonts,
  };
}

export default useTheme;
