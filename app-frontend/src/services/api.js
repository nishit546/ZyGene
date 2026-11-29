import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { router } from "expo-router";
import Constants from "expo-constants";

const BACKEND_PORT = 4000;
export const PRODUCTION_BACKEND_URL = "https://zygene.onrender.com/api";

/**
 * Dynamically resolves the API base URL.
 * Uses the live deployed Render backend URL (https://zygene.onrender.com/api)
 * or environment variable EXPO_PUBLIC_API_URL.
 */
const getBaseUrl = () => {
  let url = process.env.EXPO_PUBLIC_API_URL || PRODUCTION_BACKEND_URL;
  if (!url || typeof url !== "string") {
    url = PRODUCTION_BACKEND_URL;
  }
  url = url.trim().replace(/\/+$/, "");
  // Automatically ensure /api is present whether user provides https://zygene.onrender.com or with /api
  if (!url.endsWith("/api")) {
    url = `${url}/api`;
  }
  return url;
};

const BASE_URL = getBaseUrl();

console.log("[API] Configured Base URL:", BASE_URL);

const API = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add JWT automatically to every request
API.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auto-handle 401 Unauthorized (expired or invalid token)
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response && error.response.status === 401) {
      const requestUrl = error.config?.url || "";
      // Do not redirect if login or register itself fails with 401
      if (
        !requestUrl.includes("/auth/login") &&
        !requestUrl.includes("/auth/register")
      ) {
        try {
          await AsyncStorage.multiRemove(["token", "user"]);
        } catch (storageErr) {
          console.log("Error clearing storage on 401:", storageErr);
        }
        try {
          router.replace("/(auth)/login");
        } catch (navErr) {
          console.log("Navigation error on 401:", navErr);
        }
      }
    }
    return Promise.reject(error);
  }
);

export default API;