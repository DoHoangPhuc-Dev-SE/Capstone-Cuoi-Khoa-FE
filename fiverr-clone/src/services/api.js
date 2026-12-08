import { apiClient } from "@/lib/apiClient";

function normalizeEndpoint(url = "") {
  return url.startsWith("/api/") ? url.slice(4) : url;
}

const api = {
  get(url, config = {}) {
    return apiClient.get(normalizeEndpoint(url), config.params, config);
  },
  post(url, body, config = {}) {
    return apiClient.post(normalizeEndpoint(url), body, config);
  },
  put(url, body, config = {}) {
    return apiClient.put(normalizeEndpoint(url), body, config);
  },
  delete(url, config = {}) {
    return apiClient.delete(normalizeEndpoint(url), config);
  },
};

export default api;