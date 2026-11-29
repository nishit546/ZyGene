import React from "react";
import { View, StyleSheet } from "react-native";
import { COLORS } from "@/constants/theme";

/**
 * ThemedView component for consistent backgrounds.
 */
export function ThemedView({ style, children, ...rest }) {
  return (
    <View style={[styles.default, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  default: {
    backgroundColor: COLORS.surface,
  },
});

export default ThemedView;
