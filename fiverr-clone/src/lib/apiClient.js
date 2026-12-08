import { getAccessToken } from "./authStorage";

export const API_BASE_URL = "https://fiverrnew.cybersoft.edu.vn/api";
const DEFAULT_CYBERSOFT_TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA5NiIsIkhldEhhblN0cmluZyI6IjI2LzAzLzIwMjciLCJIZXRIYW5UaW1lIjoiMTgwNjAxOTIwMDAwMCIsIm5iZiI6MTc3OTM4MjgwMCwiZXhwIjoxODA2MTY2ODAwfQ.nyMeGjw2z9bs_PhOzMtX4Gvf6t_ykYuPM_BmB2uYAKU";

function getCybersoftToken(customToken = "") {
  return (
    customToken ||
    process.env.NEXT_PUBLIC_CYBERSOFT_TOKEN ||
    DEFAULT_CYBERSOFT_TOKEN
  );
}

function buildUrl(endpoint, params) {
  const cleanPath = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${API_BASE_URL}${cleanPath}`;

  if (!params || typeof params !== "object") {
    return url;
  }

  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `${url}${url.includes("?") ? "&" : "?"}${queryString}` : url;
}

export function buildHeaders(customHeaders = {}, customToken = "") {
  const headers = {
    "Content-Type": "application/json",
    tokenCybersoft: getCybersoftToken(customToken),
    ...customHeaders,
  };

  const accessToken = getAccessToken();
  if (accessToken && !headers.token && !headers.Authorization) {
    headers.token = accessToken;
    headers.Authorization = `Bearer ${accessToken}`;
  }

  return headers;
}

async function parseResponseBody(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function apiRequest(endpoint, options = {}) {
  const {
    method = "GET",
    body,
    params,
    headers: customHeaders,
    cybersoftToken,
  } = options;

  const response = await fetch(buildUrl(endpoint, params), {
    method,
    headers: buildHeaders(customHeaders, cybersoftToken),
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const payload = await parseResponseBody(response);

  if (!response.ok) {
    const error = new Error(
      payload?.message ||
        payload?.content ||
        `Request failed with status ${response.status}`
    );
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