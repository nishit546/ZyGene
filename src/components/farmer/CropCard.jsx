import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING, SHADOWS } from "@/constants/theme";
import StatusBadge from "../ui/StatusBadge";
import CropLifecycleProgress from "../ui/CropLifecycleProgress";

/**
 * Reusable Crop Presentation Card with Photo Thumbnail
 */
export function CropCard({ crop, onPress }) {
  if (!crop) return null;
  const isHarvested = (crop.crop_status || "").toLowerCase() === "harvested";
  const stage = crop.current_stage || "Vegetative";

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleWrap}>
          <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
            {crop.image_url ? (
              <Image
                source={{ uri: crop.image_url }}
                style={styles.cropThumb}
                resizeMode="cover"
              />
            ) : null}
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: "row", alignItems: "center", flexWrap: "wrap" }}>
                <Text style={styles.cropName}>{crop.crop_name || "Unnamed Crop"}</Text>
                {crop.sync_status === "pending" && (
                  <View style={styles.pendingBadge}>
                    <Text style={styles.pendingText}>Pending Sync</Text>
                  </View>
                )}
              </View>
              {crop.variety ? (
                <Text style={styles.varietyText}>{crop.variety}</Text>
              ) : null}
            </View>
          </View>
          <Ionicons name="chevron-forward" size={16} color={COLORS.borderDark} />
        </View>
      </View>

      <View style={styles.stageSection}>
        <CropLifecycleProgress currentStage={stage} />
      </View>

      <View style={styles.cardMetaRow}>
        <View style={styles.metaIconRow}>
          <Ionicons name="map-outline" size={14} color={COLORS.textSecondary} style={{ marginRight: 4 }} />
          <Text style={styles.cropField} numberOfLines={1}>
            {crop.field_name || "Unassigned"}
          </Text>
        </View>
        <StatusBadge status={isHarvested ? "Harvested" : "Active"} size="sm" />
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.sownText}>
          Sown: <Text style={styles.sownValue}>{crop.sowing_date ? String(crop.sowing_date).split("T")[0] : "N/A"}</Text>
        </Text>
        {crop.expected_harvest_date ? (
          <Text style={styles.harvestText}>
            Est. Harvest: <Text style={styles.harvestValue}>{String(crop.expected_harvest_date).split("T")[0]}</Text>
          </Text>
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
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardTitleWrap: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
  },
  cropThumb: {
    width: 44,
    height: 44,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: COLORS.surfaceSubtle,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  cropName: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.text,
  },
  varietyText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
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
  stageSection: {
    marginTop: 10,
  },
  cardMetaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  metaIconRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  cropField: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 10,
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  sownText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  sownValue: {
    fontWeight: "600",
    color: COLORS.text,
  },
  harvestText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  harvestValue: {
    fontWeight: "600",
    color: COLORS.primary,
  },
});

export default CropCard;
