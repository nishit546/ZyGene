import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING, SHADOWS } from "@/constants/theme";
import StatusBadge from "../ui/StatusBadge";

/**
 * Reusable Field Trial Card
 */
export function TrialCard({ trial, onPress }) {
  if (!trial) return null;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.titleWrap}>
          <Text style={styles.title}>{trial.trial_name || trial.name || "Trial"}</Text>
          <Text style={styles.design}>{trial.trial_design || "Field Trial"}</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={COLORS.borderDark} />
      </View>

      <View style={styles.metaRow}>
        <StatusBadge status={trial.status || "Ongoing"} size="sm" />
        <View style={styles.locationWrap}>
          <Ionicons name="location-outline" size={13} color={COLORS.textSecondary} style={{ marginRight: 2 }} />
          <Text style={styles.locationText}>{trial.location || "Plot"}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.base,
    marginBottom: SPACING.md,
    ...SHADOWS.subtle,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },
  design: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  locationWrap: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});

export default TrialCard;
