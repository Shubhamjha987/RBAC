import api from "../api/axiosConfig";

/**
 * Auth Service
 * Wraps all authentication-related API calls.
 */
export const authService = {
  /**
   * Register a new user
   * @param {{ name, email, password, role }} userData
   */
  register: async (userData) => {
    const { data } = await api.post("/auth/register", userData);
    return data;
  },

  /**
   * Login with email + password, returns user + JWT
   * @param {{ email, password }} credentials
   */
  login: async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    return data;
  },

  /**
   * Fetch the currently authenticated user's profile
   */
  getMe: async () => {
    const { data } = await api.get("/auth/me");
    return data;
  },
};
