const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export function assetUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${API_URL}${path}`;
}

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const err = new Error(body.error || res.statusText);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export const api = {
  getFeatured: () => request("/api/featured"),
  listProducts: () => request("/api/products"),
  getProduct: (id) => request(`/api/products/${id}`),
  createProduct: (data) =>
    request("/api/products", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
