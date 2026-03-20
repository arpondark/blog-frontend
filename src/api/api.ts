import axios from "axios";

// The Vite proxy handles the CORS issue by forwarding requests starting with "/api"
// But the rewrite in vite.config.ts removes the "/api" prefix before hitting the backend
const BASE_URL = "/api";

export const API = axios.create({
  baseURL: BASE_URL,
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete API.defaults.headers.common["Authorization"];
  }
};