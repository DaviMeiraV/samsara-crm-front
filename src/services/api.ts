// src/services/api.ts
import axios from "axios";

// aponte para a URL do seu backend Java/Spring
const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// injeta o token em todas as requisições, se existir
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
