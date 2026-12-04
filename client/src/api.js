const BASE = import.meta.env.VITE_API_URL || "/api";

export const auth = {
  get token() {
    try {
      return localStorage.getItem("token");
    } catch {
      return null;
    }
  },
  set(token) {
    try {
      localStorage.setItem("token", token);
    } catch {
      /* storage unavailable */
    }
  },
  clear() {
    try {
      localStorage.removeItem("token");
    } catch {
      /* storage unavailable */
    }
  },
};

async function request(path, { method = "GET", body, admin = false } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (admin) headers.Authorization = `Bearer ${auth.token}`;

  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Check that the API is running.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.error || "Something went wrong.");
    error.status = res.status;
    throw error;
  }
  return data;
}

export const api = {
  sendInquiry: (form) => request("/contact", { method: "POST", body: form }),
  getProjects: () => request("/projects"),
  login: (credentials) => request("/auth/login", { method: "POST", body: credentials }),
  getInquiries: () => request("/contact", { admin: true }),
  updateInquiry: (id, status) => request(`/contact/${id}`, { method: "PATCH", body: { status }, admin: true }),
  deleteInquiry: (id) => request(`/contact/${id}`, { method: "DELETE", admin: true }),
  addProject: (project) => request("/projects", { method: "POST", body: project, admin: true }),
  updateProject: (id, project) => request(`/projects/${id}`, { method: "PUT", body: project, admin: true }),
  deleteProject: (id) => request(`/projects/${id}`, { method: "DELETE", admin: true }),
};
