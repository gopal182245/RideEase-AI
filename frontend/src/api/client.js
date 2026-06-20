import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("rideease_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("rideease_token");
      localStorage.removeItem("rideease_user");
    }
    return Promise.reject(err);
  }
);

export const uploadsBase = import.meta.env.VITE_UPLOADS_URL || "http://localhost:5000";

export default api;
