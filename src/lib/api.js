import axios from "axios";

const api = axios.create({
  baseURL: "https://bt.kryptonfun.in/api",
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("session");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
