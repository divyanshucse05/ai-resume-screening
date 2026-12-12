const BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const TOKEN_KEY = "talentpulse_token";

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const token = getAuthToken();
  const headers = new Headers(options.headers || {});
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export const api = {
  getHealth: () => request("/api/health"),

  registerCandidate: (payload) =>
    request("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    request("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  getMe: () => request("/api/auth/me"),

  getJobs: () => request("/api/jobs"),
  createJob: (payload) =>
    request("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  deleteJob: (id) =>
    request(`/api/jobs/${id}`, {
      method: "DELETE",
    }),

  getMyApplications: () => request("/api/candidates/my"),

  getCandidates: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, String(value));
      }
    });
    const qs = query.toString();
    return request(`/api/candidates${qs ? `?${qs}` : ""}`);
  },

  screenResumes: ({ jobId, files, resumeText, name, email }) => {
    if (files && files.length > 0) {
      const formData = new FormData();
      formData.append("jobId", jobId);
      for (const file of files) {
        formData.append("resumes", file);
      }
      return request("/api/candidates/screen", {
        method: "POST",
        body: formData,
      });
    }

    return request("/api/candidates/screen", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId, resumeText, name, email }),
    });
  },

  autoShortlist: (payload) =>
    request("/api/candidates/shortlist/auto", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),

  updateCandidateStatus: (id, status) =>
    request(`/api/candidates/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }),

  deleteCandidate: (id) =>
    request(`/api/candidates/${id}`, {
      method: "DELETE",
    }),
};
