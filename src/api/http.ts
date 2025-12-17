import axios from "axios";

export const http = axios.create({
  timeout: 12000,
  headers: { "Content-Type": "application/json" },
});
