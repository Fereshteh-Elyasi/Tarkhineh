// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import { apiFetch } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [loading, setLoading] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    let alive = true;
    apiFetch("/auth/me")
      .then((data) => {
        if (alive) setUser(data.user || data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        if (alive) {
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [token]);

  // AuthModal calls login(user, token)
  const login = useCallback((userData, newToken) => {
    const t = typeof userData === "string" ? userData : newToken;
    const u = typeof userData === "string" ? newToken : userData;
    if (t) localStorage.setItem("token", t);
    setToken(t || null);
    setUser(u || null);
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch (_) {}
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: !!token && !!user,
      isAdmin: !!(user && user.isAdmin),
      login,
      logout,
      setUser,
    }),
    [user, token, loading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
