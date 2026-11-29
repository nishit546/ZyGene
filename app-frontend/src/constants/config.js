/**
 * ZyGene Runtime Configuration
 */

import { Platform } from "react-native";

export const API_CONFIG = {
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || (Platform.OS === "android" ? "http://10.0.2.2:4000/api" : "http://localhost:4000/api"),
  TIMEOUT_MS: 15000,
  RETRY_LIMIT: 3,
  SYNC_INTERVAL_MS: 30000,
};

export const APP_CONFIG = {
  NAME: "ZyGene",
  VERSION: "1.0.0",
  OFFLINE_STORAGE_VERSION: 1,
};

export default {
  API_CONFIG,
  APP_CONFIG,
};
