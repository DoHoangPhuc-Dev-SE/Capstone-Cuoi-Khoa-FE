
import axios from "axios";
import { getAccessToken } from "@/lib/authStorage";

const api = axios.create({
  baseURL: "https://fiverrnew.cybersoft.edu.vn",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    tokenCybersoft: process.env.NEXT_PUBLIC_CYBERSOFT_TOKEN,
  },
});

// Tự động thêm JWT của người dùng vào mỗi request
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();

    if (token) {
      config.headers.token = token;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
