const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new Error(
      "Tidak bisa terhubung ke server. Pastikan backend NestJS berjalan di " + BASE_URL,
    );
  }

  if (res.status === 204) return null;

  let body = null;
  const text = await res.text();
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = null;
    }
  }

  if (!res.ok) {
    const message =
      (body && (Array.isArray(body.message) ? body.message.join(", ") : body.message)) ||
      `Permintaan gagal (${res.status})`;
    throw new Error(message);
  }

  return body;
}

export const todoApi = {
  list: (filter) => {
    const query = filter === undefined ? "" : `?completed=${filter}`;
    return request(`/todos${query}`);
  },
  create: (payload) =>
    request("/todos", { method: "POST", body: JSON.stringify(payload) }),
  update: (id, payload) =>
    request(`/todos/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  remove: (id) => request(`/todos/${id}`, { method: "DELETE" }),
};
