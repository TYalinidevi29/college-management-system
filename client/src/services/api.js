// Ella backend requests-um inga than. credentials:"include" => cookie anupum.
const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const res = await fetch(BASE + path, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    data = null;
  }
  if (!res.ok) {
    throw new Error((data && data.message) || "Something went wrong");
  }
  return data;
}

export const authApi = {
  register: (body) => request("/api/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) => request("/api/auth/login", { method: "POST", body: JSON.stringify(body) }),
  me: () => request("/api/auth/me"),
  logout: () => request("/api/auth/logout", { method: "POST" }),
};

// Student / Staff / Parents / Department ellathukkum same functions
export function crudApi(endpoint) {
  return {
    list: () => request(endpoint),
    get: (id) => request(`${endpoint}/${id}`),
    create: (body) => request(endpoint, { method: "POST", body: JSON.stringify(body) }),
    update: (id, body) => request(`${endpoint}/${id}`, { method: "PUT", body: JSON.stringify(body) }),
    remove: (id) => request(`${endpoint}/${id}`, { method: "DELETE" }),
  };
}
