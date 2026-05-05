export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://murshid-backend.onrender.com";

export const apiEndpoints = {
  chat: `${API_BASE_URL}/api/chat/message`,
};