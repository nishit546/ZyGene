import "../../global.css";
import { useEffect } from "react";
import { Platform } from "react-native";
import { Stack } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { cssInterop } from "nativewind";
import * as SplashScreen from "expo-splash-screen";
import { COLORS } from "@/constants/theme";
import BiometricGate from "@/components/common/BiometricGate";

// Keep native splash screen visible while app initializes resources
SplashScreen.preventAutoHideAsync().catch(() => {});

// Enable NativeWind className on SafeAreaView
cssInterop(SafeAreaView, { className: "style" });

// Universal browser style injection for web to completely eradicate browser outline boxes
if (Platform.OS === "web" && typeof document !== "undefined") {
  const styleId = "zygene-web-input-focus-reset";
  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      *, *::before, *::after {
        box-sizing: border-box;
      }
      /* Remove browser focus rectangles universally across all inputs and textareas */
      input, textarea, select, [contenteditable="true"], [role="textbox"], .css-textinput-11aywtz {
        outline: none !important;
        outline-style: none !important;
        outline-width: 0 !important;
        outline-color: transparent !important;
        box-shadow: none !important;
        -webkit-tap-highlight-color: transparent !important;
      }
      input:focus, textarea:focus, select:focus, [contenteditable="true"]:focus, [role="textbox"]:focus, .css-textinput-11aywtz:focus {
        outline: none !important;
        outline-style: none !important;
        outline-width: 0 !important;
        outline-color: transparent !important;
        box-shadow: none !important;
      }
      input:focus-visible, textarea:focus-visible, select:focus-visible {
        outline: none !important;
        outline-style: none !important;
        outline-width: 0 !important;
      }
      /* Custom sleek scrollbar for web */
      ::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }
      ::-webkit-scrollbar-track {
        background: #f8fafc;
      }
      ::-webkit-scrollbar-thumb {
        background: #cbd5e1;
        border-radius: 4px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: #94a3b8;
      }
    `;
    document.head.appendChild(style);
  }
}

// Modal presentation options for create / action sheets
const modalScreenOptions = {
  presentation: Platform.OS === "ios" ? "modal" : "card",
  animation: "slide_from_bottom",
  animationDuration: 280,
  gestureDirection: "vertical",
  gestureEnabled: true,
};

// Sibling bottom tab / workspace navigation options with smooth animated transitions
const tabScreenOptions = {
  animation: "fade",
  animationDuration: 220,
};

export default function RootLayout() {
  useEffect(() => {
    // Re-verify in useEffect for hot-reload persistence
    if (Platform.OS === "web" && typeof document !== "undefined") {
      const styleId = "zygene-web-input-focus-reset";
      if (!document.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
          input, textarea, select, [contenteditable="true"], [role="textbox"] {
            outline: none !important;
            outline-style: none !important;
            outline-width: 0 !important;
            box-shadow: none !important;
          }
          input:focus, textarea:focus, select:focus, [contenteditable="true"]:focus {
            outline: none !important;
            outline-style: none !important;
            outline-width: 0 !important;
            box-shadow: none !important;
          }
        `;
        document.head.appendChild(style);
      }
    }

    // Hide splash screen smoothly once initialization is done
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider style={{ flex: 1, backgroundColor: COLORS.background }}>
      <BiometricGate>
        <Stack
          screenOptions={{
          headerShown: false,
          // Prevent screen transition flickering or white flash by unifying background
          contentStyle: { backgroundColor: COLORS.background },
          // Native platform stack transitions: iOS native or Android crisp slide_from_right
          animation: Platform.OS === "ios" ? "default" : "slide_from_right",
          animationDuration: 250,
          gestureEnabled: true,
          gestureDirection: "horizontal",
          animationTypeForReplace: "push",
        }}
      >
        {/* Root Landing Screen */}
        <Stack.Screen
          name="index"
          options={{
            animation: "fade",
            animationDuration: 200,
          }}
        />

        {/* Route Groups */}
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(farmer)" options={{ headerShown: false }} />
        <Stack.Screen name="(breeder)" options={{ headerShown: false }} />

        {/* 404 Fallback */}
        <Stack.Screen name="+not-found" options={{ title: "Not Found" }} />
      </Stack>
      </BiometricGate>
    </SafeAreaProvider>
  );
}