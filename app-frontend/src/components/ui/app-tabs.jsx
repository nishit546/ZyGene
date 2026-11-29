import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Platform,
} from "react-native";
import { useRouter, usePathname } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";

/**
 * Complete catalog of all application screens across ZyGENE.
 * Each entry defines its route, role, label, icon, and description.
 */
export const ALL_SCREENS = [
  // Farmer Screens
  {
    id: "farmer-dashboard",
    title: "Farmer Dashboard",
    category: "Farmer",
    route: "/(farmer)/dashboard",
    icon: "home-outline",
    activeIcon: "home",
    description: "Farm overview, weather, live metrics, and quick actions",
  },
  {
    id: "farmer-crops",
    title: "Crops",
    category: "Farmer",
    route: "/(farmer)/crops",
    icon: "leaf-outline",
    activeIcon: "leaf",
    description: "Active crop management, field allocation, and growth monitoring",
  },
  {
    id: "farmer-crops-create",
    title: "Add Crop",
    category: "Farmer",
    route: "/(farmer)/crops/create",
    icon: "add-circle-outline",
    activeIcon: "add-circle",
    description: "Register new crop with field link and crop photo capture",
  },
  {
    id: "farmer-fields",
    title: "Fields",
    category: "Farmer",
    route: "/(farmer)/fields",
    icon: "map-outline",
    activeIcon: "map",
    description: "Field parcels, acreage, soil types, and boundaries",
  },
  {
    id: "farmer-fields-create",
    title: "Add Field",
    category: "Farmer",
    route: "/(farmer)/fields/create",
    icon: "add-outline",
    activeIcon: "add",
    description: "Define new agricultural field parcel",
  },
  {
    id: "farmer-farm-map",
    title: "Farm Map",
    category: "Farmer",
    route: "/(farmer)/farm-map",
    icon: "navigate-outline",
    activeIcon: "navigate",
    description: "Interactive GPS map of farm fields and markers",
  },
  {
    id: "farmer-tasks",
    title: "Tasks",
    category: "Farmer",
    route: "/(farmer)/tasks",
    icon: "checkbox-outline",
    activeIcon: "checkbox",
    description: "Farm operational tasks, scheduling, and checklists",
  },
  {
    id: "farmer-create-task",
    title: "Create Task",
    category: "Farmer",
    route: "/(farmer)/create-task",
    icon: "create-outline",
    activeIcon: "create",
    description: "Schedule new farm activity or labor assignment",
  },
  {
    id: "farmer-sync",
    title: "Offline Sync",
    category: "Farmer",
    route: "/(farmer)/sync",
    icon: "sync-outline",
    activeIcon: "sync",
    description: "SQLite offline sync queue, sync status, and manual sync",
  },
  {
    id: "farmer-files",
    title: "PDF Reports",
    category: "Farmer",
    route: "/(farmer)/files",
    icon: "document-text-outline",
    activeIcon: "document-text",
    description: "Export farm reports, PDF generation, and document archive",
  },
  {
    id: "farmer-reminders",
    title: "Reminders",
    category: "Farmer",
    route: "/(farmer)/reminders",
    icon: "alarm-outline",
    activeIcon: "alarm",
    description: "Irrigation alerts, spraying schedules, and notifications",
  },
  {
    id: "farmer-field-work",
    title: "Field Work",
    category: "Farmer",
    route: "/(farmer)/field-work",
    icon: "construct-outline",
    activeIcon: "construct",
    description: "Agronomic logs, treatments, fertilizer, and machinery log",
  },
  {
    id: "farmer-notifications",
    title: "Notifications",
    category: "Farmer",
    route: "/(farmer)/notifications",
    icon: "notifications-outline",
    activeIcon: "notifications",
    description: "Real-time farm alerts and system updates",
  },
  {
    id: "farmer-profile",
    title: "Farmer Profile",
    category: "Farmer",
    route: "/(farmer)/profile",
    icon: "person-outline",
    activeIcon: "person",
    description: "Account details, farm identification, and preferences",
  },
  {
    id: "farmer-settings",
    title: "Settings",
    category: "Farmer",
    route: "/(farmer)/settings",
    icon: "settings-outline",
    activeIcon: "settings",
    description: "App configurations, offline toggles, and security",
  },
  {
    id: "farmer-more",
    title: "More",
    category: "Farmer",
    route: "/(farmer)/more",
    icon: "grid-outline",
    activeIcon: "grid",
    description: "All farmer tools, utilities, and integrations directory",
  },
  {
    id: "farmer-about",
    title: "About",
    category: "Farmer",
    route: "/(farmer)/about",
    icon: "information-circle-outline",
    activeIcon: "information-circle",
    description: "ZyGENE application version, SDK info, and legal",
  },

  // Breeder Screens
  {
    id: "breeder-dashboard",
    title: "Breeder Dashboard",
    category: "Breeder",
    route: "/(breeder)/dashboard",
    icon: "flask-outline",
    activeIcon: "flask",
    description: "Breeding programs, trial KPIs, and genetic analytics overview",
  },
  {
    id: "breeder-programs",
    title: "Programs",
    category: "Breeder",
    route: "/(breeder)/programs",
    icon: "library-outline",
    activeIcon: "library",
    description: "Active breeding programs, objectives, and lineage tracking",
  },
  {
    id: "breeder-programs-create",
    title: "New Program",
    category: "Breeder",
    route: "/(breeder)/programs/create",
    icon: "add-circle-outline",
    activeIcon: "add-circle",
    description: "Initiate new breeding research and development program",
  },
  {
    id: "breeder-crosses",
    title: "Crosses",
    category: "Breeder",
    route: "/(breeder)/crosses",
    icon: "git-merge-outline",
    activeIcon: "git-merge",
    description: "Parental crosses, pedigree matrix, and progeny management",
  },
  {
    id: "breeder-crosses-create",
    title: "New Cross",
    category: "Breeder",
    route: "/(breeder)/crosses/create",
    icon: "duplicate-outline",
    activeIcon: "duplicate",
    description: "Record cross pollination between female and male parents",
  },
  {
    id: "breeder-trials",
    title: "Trials",
    category: "Breeder",
    route: "/(breeder)/trials",
    icon: "clipboard-outline",
    activeIcon: "clipboard",
    description: "Multi-environment trial evaluations and trait observations",
  },
  {
    id: "breeder-trials-create",
    title: "New Trial",
    category: "Breeder",
    route: "/(breeder)/trials/create",
    icon: "add-outline",
    activeIcon: "add",
    description: "Set up experimental trial plot and scoring parameters",
  },
  {
    id: "breeder-analytics",
    title: "Analytics",
    category: "Breeder",
    route: "/(breeder)/analytics",
    icon: "bar-chart-outline",
    activeIcon: "bar-chart",
    description: "Genetic gain, yield performance, and trait distribution charts",
  },
  {
    id: "breeder-profile",
    title: "Breeder Profile",
    category: "Breeder",
    route: "/(breeder)/profile",
    icon: "person-outline",
    activeIcon: "person",
    description: "Breeder credentials, institute affiliations, and settings",
  },

  // Auth Screens
  {
    id: "auth-login",
    title: "Login",
    category: "Auth",
    route: "/(auth)/login",
    icon: "log-in-outline",
    activeIcon: "log-in",
    description: "User sign in and biometric authentication",
  },
  {
    id: "auth-register",
    title: "Register",
    category: "Auth",
    route: "/(auth)/register",
    icon: "person-add-outline",
    activeIcon: "person-add",
    description: "Account creation for Farmer or Breeder roles",
  },
];

/**
 * AppTabs component showing interactive screen navigation tabs.
 * Can be used as a bottom navigation bar or a full screen explorer.
 */
export function AppTabs({
  role = "farmer", // "farmer" | "breeder" | "all"
  mode = "compact", // "compact" (bottom bar) | "expanded" (screen explorer)
  style,
  onSelectScreen,
}) {
  const router = useRouter();
  const currentPath = usePathname();
  const [selectedCategory, setSelectedCategory] = useState(
    role === "breeder" ? "Breeder" : role === "all" ? "All" : "Farmer"
  );

  const filteredScreens = ALL_SCREENS.filter((screen) => {
    if (selectedCategory === "All") return true;
    return screen.category === selectedCategory;
  });

  const handleNavigate = (screen) => {
    if (onSelectScreen) {
      onSelectScreen(screen);
    } else {
      router.push(screen.route);
    }
  };

  if (mode === "expanded") {
    return (
      <View style={[styles.expandedContainer, style]}>
        {/* Category Pill Filters */}
        <View style={styles.categoryBar}>
          {["All", "Farmer", "Breeder", "Auth"].map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryPill,
                  isSelected && styles.categoryPillActive,
                ]}
                onPress={() => setSelectedCategory(cat)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.categoryPillText,
                    isSelected && styles.categoryPillTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Scrollable Screen Cards List */}
        <ScrollView
          style={styles.screenList}
          contentContainerStyle={styles.screenListContent}
          showsVerticalScrollIndicator={false}
        >
          {filteredScreens.map((screen) => {
            const isActive = currentPath === screen.route;
            return (
              <TouchableOpacity
                key={screen.id}
                style={[styles.screenCard, isActive && styles.screenCardActive]}
                onPress={() => handleNavigate(screen)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.screenIconBox,
                    isActive && styles.screenIconBoxActive,
                  ]}
                >
                  <Ionicons
                    name={isActive ? screen.activeIcon : screen.icon}
                    size={22}
                    color={isActive ? "#FFFFFF" : COLORS.primary}
                  />
                </View>
                <View style={styles.screenInfo}>
                  <View style={styles.screenTitleRow}>
                    <Text style={styles.screenTitle}>{screen.title}</Text>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{screen.category}</Text>
                    </View>
                  </View>
                  <Text style={styles.screenDescription} numberOfLines={1}>
                    {screen.description}
                  </Text>
                  <Text style={styles.screenRoute}>{screen.route}</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    );
  }

  // Compact Bottom Bar Mode
  const primaryTabs =
    role === "breeder"
      ? [
          ALL_SCREENS.find((s) => s.id === "breeder-dashboard"),
          ALL_SCREENS.find((s) => s.id === "breeder-programs"),
          ALL_SCREENS.find((s) => s.id === "breeder-crosses"),
          ALL_SCREENS.find((s) => s.id === "breeder-trials"),
          ALL_SCREENS.find((s) => s.id === "breeder-analytics"),
        ].filter(Boolean)
      : [
          ALL_SCREENS.find((s) => s.id === "farmer-dashboard"),
          ALL_SCREENS.find((s) => s.id === "farmer-crops"),
          ALL_SCREENS.find((s) => s.id === "farmer-fields"),
          ALL_SCREENS.find((s) => s.id === "farmer-farm-map"),
          ALL_SCREENS.find((s) => s.id === "farmer-more"),
        ].filter(Boolean);

  return (
    <View style={[styles.bottomContainer, style]}>
      {primaryTabs.map((tab) => {
        const isActive = currentPath === tab.route;
        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabItem}
            onPress={() => handleNavigate(tab)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isActive ? tab.activeIcon : tab.icon}
              size={22}
              color={isActive ? COLORS.primary : COLORS.textSecondary}
            />
            <Text
              style={[
                styles.tabLabel,
                isActive && styles.tabLabelActive,
              ]}
              numberOfLines={1}
            >
              {tab.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // Compact Bottom Bar
  bottomContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: COLORS.border || "#E2E8E2",
    paddingVertical: 8,
    paddingHorizontal: 4,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
  },
  tabLabel: {
    fontSize: 11,
    color: COLORS.textSecondary || "#5A6B63",
    marginTop: 3,
    fontWeight: "500",
  },
  tabLabelActive: {
    color: COLORS.primary || "#1B5E20",
    fontWeight: "700",
  },

  // Expanded Explorer Mode
  expandedContainer: {
    flex: 1,
    backgroundColor: COLORS.background || "#F8FAF8",
  },
  categoryBar: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border || "#E2E8E2",
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#F4F6F4",
  },
  categoryPillActive: {
    backgroundColor: COLORS.primary || "#1B5E20",
  },
  categoryPillText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textSecondary || "#5A6B63",
  },
  categoryPillTextActive: {
    color: "#FFFFFF",
  },
  screenList: {
    flex: 1,
  },
  screenListContent: {
    padding: 16,
    gap: 10,
  },
  screenCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border || "#E2E8E2",
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 2,
  },
  screenCardActive: {
    borderColor: COLORS.primary || "#1B5E20",
    backgroundColor: "#F1F8F1",
  },
  screenIconBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#E8F5E9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  screenIconBoxActive: {
    backgroundColor: COLORS.primary || "#1B5E20",
  },
  screenInfo: {
    flex: 1,
    marginRight: 8,
  },
  screenTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  screenTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text || "#1C2526",
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: "#EEF2EE",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: COLORS.textSecondary || "#5A6B63",
  },
  screenDescription: {
    fontSize: 12,
    color: COLORS.textSecondary || "#5A6B63",
    marginBottom: 3,
  },
  screenRoute: {
    fontSize: 10,
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
    color: COLORS.primary || "#1B5E20",
  },
});

export default AppTabs;
