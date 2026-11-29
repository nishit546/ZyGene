import React from "react";
import { Stack } from "expo-router";

/**
 * Breeder Route Group Layout
 */
export default function BreederLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
      }}
    >
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="analytics/index" />
    </Stack>
  );
}
