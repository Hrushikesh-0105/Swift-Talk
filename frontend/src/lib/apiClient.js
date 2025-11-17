// src/lib/apiClient.js
export const BASE_URL = import.meta.env.VITE_API_URL;

export async function apiClient(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  const config = {
    method: options.method || "GET",
    credentials: "include", // send cookies
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  };

  const response = await fetch(url, config);

  // --- SAFE JSON HANDLING ----------------
  let data = null;
  const text = await response.text(); // always succeeds

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null; // ignore invalid JSON
    }
  }
  // ---------------------------------------

  if (!response.ok) {
    throw {
      status: response.status,
      message: data?.message || "Request failed",
    };
  }

  return data;
}

