import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING } from "@/constants/theme";

/**
 * Reusable Measurement Card
 */
export function MeasurementCard({ item }) {
  if (!item) return null;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconBadge}>
          <Ionicons name="speedometer-outline" size={16} color={COLORS.primary} />
        </View>
        <View style={styles.info}>
          <Text style={styles.title}>{item.measurement_type || "Measurement"}</Text>
          <Text style={styles.date}>{item.recorded_at ? String(item.recorded_at).split("T")[0] : "Recorded"}</Text>
        </View>
        <Text style={styles.value}>
          {item.value} <Text style={styles.unit}>{item.unit || ""}</Text>
        </Text>
      </View>
      {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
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
    marginBottom: SPACING.sm,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  date: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  value: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.primary,
  },
  unit: {
    fontSize: 12,
    fontWeight: "400",
    color: COLORS.textSecondary,
  },
  notes: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 8,
    fontStyle: "italic",
  },
});

export default MeasurementCard;
