import { API_BASE } from "../config/api.js";

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || data.error || "Request failed");
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

/**
 * Fetch all service categories from the backend.
 */
export async function getCategories() {
  return request("/api/categories");
}

/**
 * Fetch all orders (for admin/list view).
 */
export async function getOrders() {
  return request("/api/orders");
}

/**
 * Create a new order. Payload: { customerName, customerPhone, designLink?, notes?, items, grandTotal }
 */
export async function createOrder(payload) {
  return request("/api/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/**
 * Health check (optional, for connection status).
 */
export async function healthCheck() {
  return request("/api/health");
}
