import { getAccessToken } from "./authStorage";

export const API_BASE_URL = "https://fiverrnew.cybersoft.edu.vn/api";
export const CYBERSOFT_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA5NiIsIkhldEhhblN0cmluZyI6IjI2LzAzLzIwMjciLCJIZXRIYW5UaW1lIjoiMTgwNjAxOTIwMDAwMCIsIm5iZiI6MTc3OTM4MjgwMCwiZXhwIjoxODA2MTY2ODAwfQ.nyMeGjw2z9bs_PhOzMtX4Gvf6t_ykYuPM_BmB2uYAKU";

export function buildHeaders(customHeaders = {}, customToken = "") {
  const headers = {
    "Content-Type": "application/json",
    tokenCybersoft: customToken || CYBERSOFT_TOKEN,
    ...customHeaders,
  };

  const accessToken = getAccessToken();
  if (accessToken && !headers.token && !headers.Authorization) {
    headers.token = accessToken;
    headers.Authorization = `Bearer ${accessToken}`;
  }

  return headers;
}

export async function apiRequest(endpoint, options = {}) {
  const {
    method = "GET",
    body,
    params,
    headers: customHeaders,
    cybersoftToken,
  } = options;

  let url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  if (params && typeof params === "object") {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += `${url.includes("?") ? "&" : "?"}${queryString}`;
    }
  }

  const response = await fetch(url, {
    method,
    headers: buildHeaders(customHeaders, cybersoftToken),
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const message =
      payload?.message ||
      payload?.content ||
      `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.data = payload;
    throw error;
  }

  return payload?.content !== undefined ? payload.content : payload;
}

export const apiClient = {
  get: (endpoint, params, options = {}) =>
    apiRequest(endpoint, { ...options, method: "GET", params }),
  post: (endpoint, body, options = {}) =>
    apiRequest(endpoint, { ...options, method: "POST", body }),
  put: (endpoint, body, options = {}) =>
    apiRequest(endpoint, { ...options, method: "PUT", body }),
  delete: (endpoint, options = {}) =>
    apiRequest(endpoint, { ...options, method: "DELETE" }),
};