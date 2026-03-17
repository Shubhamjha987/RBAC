import api from "../api/axiosConfig";

/**
 * User Service
 * Wraps all user CRUD API calls.
 * All routes require a valid JWT (automatically attached by axiosConfig).
 */
export const userService = {
  /** GET /api/users — Admin only */
  getAllUsers: async () => {
    const { data } = await api.get("/users");
    return data;
  },

  /** GET /api/users/:id — Admin or owner */
  getUserById: async (id) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  /** POST /api/users — Admin only */
  createUser: async (userData) => {
    const { data } = await api.post("/users", userData);
    return data;
  },

  /** PUT /api/users/:id — Admin (any field) | User (own profile) */
  updateUser: async (id, userData) => {
    const { data } = await api.put(`/users/${id}`, userData);
    return data;
  },

  /** DELETE /api/users/:id — Admin only */
  deleteUser: async (id) => {
    const { data } = await api.delete(`/users/${id}`);
    return data;
  },
};
