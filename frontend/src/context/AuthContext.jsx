import { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../services/authService";

/**
 * AuthContext
 * Provides global authentication state: current user, token, and auth actions.
 * Persists user & token in localStorage so auth survives page refreshes.
 */
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // true while restoring session

  // ── Restore session from localStorage on mount ────────────
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // ── Persist helpers ───────────────────────────────────────
  const persist = (userData, jwtToken) => {
    const sanitized = {
      _id: userData._id,
      name: userData.name,
      email: userData.email,
      role: userData.role,
    };
    setUser(sanitized);
    setToken(jwtToken);
    localStorage.setItem("token", jwtToken);
    localStorage.setItem("user", JSON.stringify(sanitized));
  };

  // ── Auth Actions ──────────────────────────────────────────
  const login = async (credentials) => {
    const data = await authService.login(credentials);
    persist(data, data.token);
    return data;
  };

  const register = async (userData) => {
    const data = await authService.register(userData);
    persist(data, data.token);
    return data;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  /** Call this after a profile update to sync the context */
  const updateUser = (updatedFields) => {
    const updated = { ...user, ...updatedFields };
    setUser(updated);
    localStorage.setItem("user", JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/**
 * useAuth — convenience hook to consume AuthContext
 * Throws if used outside of <AuthProvider>
 */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
