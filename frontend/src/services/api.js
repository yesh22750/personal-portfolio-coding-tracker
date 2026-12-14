import axios from "axios";

const configuredUrl = import.meta.env.VITE_API_URL?.trim();

const normalizedUrl = configuredUrl
  ? configuredUrl.replace(/\/+$/, "")
  : "http://localhost:5000";

const API_BASE_URL = normalizedUrl.endsWith("/api")
  ? normalizedUrl
  : `${normalizedUrl}/api`;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;