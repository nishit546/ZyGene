import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING, SHADOWS } from "@/constants/theme";
import StatusBadge from "../ui/StatusBadge";

/**
 * Reusable Breeding Program Card
 */
export function ProgramCard({ program, onPress }) {
  if (!program) return null;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.titleWrap}>
          <Text style={styles.name}>{program.program_name || program.name || "Breeding Program"}</Text>
          <Text style={styles.crop}>{program.crop_type || program.crop_name || "General"}</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={COLORS.borderDark} />
      </View>

      <View style={styles.metaRow}>
        <StatusBadge status={program.status || "Active"} size="sm" />
        <Text style={styles.dates}>
          {program.start_date ? String(program.start_date).split("T")[0] : ""} - {program.end_date ? String(program.end_date).split("T")[0] : "Present"}
        </Text>
      </View>

      {program.objective ? (
        <Text style={styles.objective} numberOfLines={2}>
          {program.objective}
        </Text>
      ) : null}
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
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },
  crop: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: "500",
    marginTop: 2,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 8,
  },
  dates: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  objective: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
});

export default ProgramCard;
