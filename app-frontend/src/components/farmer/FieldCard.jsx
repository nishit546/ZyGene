import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING, SHADOWS } from "@/constants/theme";

/**
 * Reusable Field Presentation Card
 */
export function FieldCard({ field, onPress }) {
  if (!field) return null;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.titleWrap}>
          <Text style={styles.fieldName}>{field.field_name || "Plot"}</Text>
          {field.sync_status === "pending" && (
            <View style={styles.pendingBadge}>
              <Text style={styles.pendingText}>Pending Sync</Text>
            </View>
          )}
        </View>
        <Ionicons name="chevron-forward" size={16} color={COLORS.borderDark} />
      </View>

      <View style={styles.detailsRow}>
        <View style={styles.metaItem}>
          <Ionicons name="location-outline" size={14} color={COLORS.textSecondary} style={{ marginRight: 4 }} />
          <Text style={styles.metaText} numberOfLines={1}>
            {field.location_name || field.location || "Coordinates recorded"}
          </Text>
        </View>
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.areaText}>
          Area: <Text style={styles.areaValue}>{field.area ? `${field.area} ${field.area_unit || "acres"}` : "Unspecified"}</Text>
        </Text>
        {field.soil_type ? (
          <Text style={styles.soilText}>{field.soil_type}</Text>
        ) : null}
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
    marginBottom: 8,
  },
  titleWrap: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  fieldName: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.text,
  },
  pendingBadge: {
    backgroundColor: "#FFF3E0",
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
    marginLeft: 6,
  },
  pendingText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#E65100",
  },
  detailsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  metaText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  areaText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  areaValue: {
    fontWeight: "600",
    color: COLORS.text,
  },
  soilText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: "500",
  },
});

export default FieldCard;
