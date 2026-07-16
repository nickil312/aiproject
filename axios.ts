import axios from "axios";

// Базовый URL бэкенда. Задай его в .env.local:
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
// NEXT_PUBLIC_API_URL=http://localhost:8080/api
});

// Перед каждым запросом подставляем токен из localStorage в заголовок Authorization,
// если он там есть. typeof window !== "undefined" - защита от падения на сервере
// (в Next.js App Router часть кода может выполняться на сервере, где localStorage нет).
api.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

export default api;