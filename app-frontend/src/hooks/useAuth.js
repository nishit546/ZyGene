import { useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getCurrentUser, getCurrentUserId, logout, confirmLogout } from "@/services/auth";

/**
 * Custom hook to access authentication status, user details, and logout.
 */
export function useAuth() {
  const [user, setUser] = useState(null);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const u = await getCurrentUser();
      const uid = await getCurrentUserId();
      setUser(u);
      setUserId(uid);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  return {
    user,
    userId,
    loading,
    refreshUser,
    logout,
    confirmLogout,
    isAuthenticated: Boolean(user),
    role: user?.role || "farmer",
  };
}

export default useAuth;
