import React from "react";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

/**
 * AnimatedIcon native component for standard Expo UI.
 */
export function AnimatedIcon({ name, size = 24, color = "#1B5E20", style }) {
  return (
    <View style={style}>
      <Ionicons name={name} size={size} color={color} />
    </View>
  );
}

export default AnimatedIcon;
