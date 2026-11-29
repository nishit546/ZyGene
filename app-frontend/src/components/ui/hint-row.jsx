import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants/theme";

/**
 * HintRow displays informational hint message with an icon.
 */
export function HintRow({ text, icon = "information-circle-outline", style }) {
  return (
    <View style={[styles.container, style]}>
      <Ionicons name={icon} size={16} color={COLORS.primary} style={styles.icon} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F4F6F4",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginVertical: 4,
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontSize: 12,
    color: "#5A6B63",
    flex: 1,
  },
});

export default HintRow;
