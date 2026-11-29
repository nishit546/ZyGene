import React from "react";
import { Stack } from "expo-router";

/**
 * Farmer Route Group Layout
 */
export default function FarmerLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="farm-map" />
      <Stack.Screen name="sync" />
      <Stack.Screen name="files" />
      <Stack.Screen name="reminders" />
      <Stack.Screen name="tasks" />
      <Stack.Screen name="create-task" />
      <Stack.Screen name="notifications" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="more" />
      <Stack.Screen name="about" />
      <Stack.Screen name="field-work" />
    </Stack>
  );
}
