const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";

export async function apiClient(path, options = {}) {
  const token = localStorage.getItem("venus_token");
  const headers = { ...(options.headers || {}) };

  // Attach JWT token if available
  if (token && !headers["Authorization"]) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  // Don't set Content-Type for FormData — browser sets it with boundary automatically
  if (options.body instanceof FormData) {
    delete headers["Content-Type"];
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const payload = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      (isJson && payload?.message) ||
      (!isJson && typeof payload === "string" && payload.trim()) ||
      "Request failed";
    throw new Error(message);
  }

  return isJson ? payload : { success: true, data: payload };
}
