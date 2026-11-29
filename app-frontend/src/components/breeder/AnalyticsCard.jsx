import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";

/**
 * Reusable Breeder Analytics Card
 */
export function AnalyticsCard({ title, value, change, icon = "stats-chart-outline" }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Ionicons name={icon} size={18} color={COLORS.primary} />
      </View>
      <Text style={styles.value}>{value}</Text>
      {change ? <Text style={styles.change}>{change}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    flex: 1,
    minWidth: 140,
    margin: 4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  value: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 6,
  },
  change: {
    fontSize: 11,
    color: COLORS.active,
    marginTop: 4,
    fontWeight: "500",
  },
});

export default AnalyticsCard;
