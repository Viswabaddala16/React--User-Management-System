// Purpose: centralize API base + helpers

export const API_BASE = "http://localhost:5001/api";

// Read auth from localStorage
export const getAuth = () => {
  const raw = localStorage.getItem("auth");
  try { return raw ? JSON.parse(raw) : null; } catch { return null; }
};

// Save auth to localStorage (token + user)
export const setAuth = (auth) => {
  localStorage.setItem("auth", JSON.stringify(auth));
};

// Clear auth
export const clearAuth = () => localStorage.removeItem("auth");

// Simple wrapper for fetch with JSON and (optional) token
export async function api(path, { method = "GET", body, token } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || "Request failed");
  }
  return data;
}
