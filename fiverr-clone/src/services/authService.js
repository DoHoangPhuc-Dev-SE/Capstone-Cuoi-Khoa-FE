import { apiClient } from "@/lib/apiClient";
import { setAccessToken, setStoredUser, clearAuthStorage } from "@/lib/authStorage";

function normalizeStringArray(value) {
  if (Array.isArray(value)) return value;

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return value.trim() ? [value.trim()] : [];
    }
  }

  return [];
}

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
  const normalizedPayload = {
    ...payload,
    skill: normalizeStringArray(payload.skill),
    certification: normalizeStringArray(payload.certification),
  };

  const updated = await apiClient.put(
    `/users/${id}`,
    normalizedPayload
  );

  setStoredUser(updated);
  return updated;
},

  logout() {
    clearAuthStorage();
  },
};