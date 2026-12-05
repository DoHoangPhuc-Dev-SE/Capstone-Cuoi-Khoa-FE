
import axios from "axios";

const api = axios.create({
  baseURL: "https://fiverrnew.cybersoft.edu.vn",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    tokenCybersoft: process.env.NEXT_PUBLIC_CYBERSOFT_TOKEN,
  },
});

export default api;
