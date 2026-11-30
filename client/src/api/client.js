import axios from "axios";

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "/api" : "http://localhost:3001")
).replace(/\/$/, "");

export function resolveApiAssetUrl(url) {
  if (!url || typeof url !== "string") return "";
  return url.replace(/^https?:\/\/(localhost|127\.0\.0\.1):3001/, API_BASE_URL);
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized access");
    } else if (error.response?.status === 403) {
      console.warn("Access forbidden");
    } else if (!error.response) {
      console.error("Network error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
