import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:8000" });

// attach the token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// token expired/invalid -> back to login
api.interceptors.response.use(
  (r) => r,
  (err) => {
    const isAuthCall = /\/(login|register)$/.test(err.config?.url || "");
    if (err.response?.status === 401 && !isAuthCall) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export const errMsg = (e) => {
  const d = e.response?.data?.detail;
  if (typeof d === "string") return d;
  if (Array.isArray(d)) return d.map((x) => x.msg).join(", ");
  return "Something went wrong";
};

export default api;
