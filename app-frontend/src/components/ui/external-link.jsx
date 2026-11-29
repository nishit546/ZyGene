import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import * as WebBrowser from "expo-web-browser";

/**
 * ExternalLink opens URL in in-app browser.
 */
export function ExternalLink({ href, children, style, textStyle }) {
  const handlePress = async () => {
    if (href) {
      await WebBrowser.openBrowserAsync(href);
    }
  };

  return (
    <TouchableOpacity onPress={handlePress} style={style} activeOpacity={0.7}>
      {typeof children === "string" ? (
        <Text style={[styles.text, textStyle]}>{children}</Text>
      ) : (
        children
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "#1B5E20",
    textDecorationLine: "underline",
  },
});

export default ExternalLink;
