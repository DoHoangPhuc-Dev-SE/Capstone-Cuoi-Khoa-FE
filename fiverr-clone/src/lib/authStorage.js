const TOKEN_KEY = "token";
const FALLBACK_TOKEN_KEY = "accessToken";
const USER_KEY = "user";

function isBrowser() {
  return typeof window !== "undefined";
}

export function getAccessToken() {
  if (!isBrowser()) return "";
  return (
    window.localStorage.getItem(TOKEN_KEY) ||
    window.localStorage.getItem(FALLBACK_TOKEN_KEY) ||
    ""
  );
}

export function setAccessToken(token) {
  if (!isBrowser()) return;
  if (!token) {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(FALLBACK_TOKEN_KEY);
    return;
  }
  const cleanToken = token.startsWith("Bearer ") ? token.slice(7) : token;
  window.localStorage.setItem(TOKEN_KEY, cleanToken);
}

export function getStoredUser() {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  if (!isBrowser()) return;
  if (!user) {
    window.localStorage.removeItem(USER_KEY);
    return;
  }
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuthStorage() {
  if (!isBrowser()) return;
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(FALLBACK_TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}