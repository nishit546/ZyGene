import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING, SHADOWS } from "@/constants/theme";
import StatusBadge from "../ui/StatusBadge";

/**
 * Reusable Breeding Cross Card
 */
export function CrossCard({ cross, onPress }) {
  if (!cross) return null;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.titleWrap}>
          <Text style={styles.code}>{cross.cross_code || cross.code || "Cross Record"}</Text>
          <Text style={styles.parents}>
            ♀ {cross.female_parent || "Parent A"} × ♂ {cross.male_parent || "Parent B"}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={COLORS.borderDark} />
      </View>

      <View style={styles.metaRow}>
        <StatusBadge status={cross.status || "Planned"} size="sm" />
        <Text style={styles.date}>
          {cross.cross_date ? String(cross.cross_date).split("T")[0] : ""}
        </Text>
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
  code: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },
  parents: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },
  date: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});

export default CrossCard;
