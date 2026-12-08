import { apiClient } from "@/lib/apiClient";
import { setAccessToken, setStoredUser, clearAuthStorage } from "@/lib/authStorage";

export const authService = {
  async login(credentials) {
    const data = await apiClient.post("/auth/signin", credentials);

    const token = data?.token || data?.accessToken || "";
    const user = data?.user || (data && typeof data === "object" ? data : null);

    if (token) {
      setAccessToken(token);
    }
    if (user) {
      setStoredUser(user);
    }

    return { token, user, raw: data };
  },

  async signup(payload) {
    return apiClient.post("/auth/signup", payload);
  },

  async getUserById(id) {
    return apiClient.get(`/users/${id}`);
  },

  async updateUserById(id, payload) {
    const updated = await apiClient.put(`/users/${id}`, payload);
    setStoredUser(updated);
    return updated;
  },

  logout() {
    clearAuthStorage();
  },
};