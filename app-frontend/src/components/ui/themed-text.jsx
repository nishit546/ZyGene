import React from "react";
import { Text, StyleSheet } from "react-native";
import { COLORS } from "@/constants/theme";

/**
 * ThemedText component with typography variants.
 */
export function ThemedText({
  type = "default",
  style,
  children,
  ...rest
}) {
  const textStyle = [
    styles.default,
    type === "title" && styles.title,
    type === "subtitle" && styles.subtitle,
    type === "defaultSemiBold" && styles.defaultSemiBold,
    type === "link" && styles.link,
    style,
  ];

  return (
    <Text style={textStyle} {...rest}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.text,
  },
  defaultSemiBold: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
    color: COLORS.text,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    lineHeight: 30,
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    lineHeight: 24,
    color: COLORS.text,
  },
  link: {
    lineHeight: 24,
    fontSize: 14,
    color: COLORS.primary,
  },
});

export default ThemedText;
