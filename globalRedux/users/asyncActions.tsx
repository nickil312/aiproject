import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import api from "@/axios"
import type {
    AuthResponse,
    LoginPayload,
    RegisterPayload,
    UpdateProfilePayload,
    User,
    ApiErrorResponse,
} from "./types";

// Достаёт человекочитаемый текст ошибки из ответа бэкенда ({"error": "..."}),
// либо возвращает запасной текст, если формат ответа неожиданный (например, сервер лежит).
function extractErrorMessage(error: unknown, fallback: string): string {
    if (axios.isAxiosError<ApiErrorResponse>(error)) {
        return error.response?.data?.error ?? fallback;
    }
    return fallback;
}

// POST /api/register
export const registerUser = createAsyncThunk<AuthResponse, RegisterPayload, { rejectValue: string }>(
    "auth/register",
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await api.post<AuthResponse>("/register", payload);
            return data;
        } catch (error) {
            return rejectWithValue(extractErrorMessage(error, "Не удалось зарегистрироваться"));
        }
    }
);

// POST /api/login
export const loginUser = createAsyncThunk<AuthResponse, LoginPayload, { rejectValue: string }>(
    "auth/login",
    async (payload, { rejectWithValue }) => {
        try {
            const { data } = await api.post<AuthResponse>("/login", payload);
            return data;
        } catch (error) {
            return rejectWithValue(extractErrorMessage(error, "Неверный логин или пароль"));
        }
    }
);

// GET /api/me - "кто я". Дёргается при заходе на сайт, если в localStorage есть токен
// (см. AuthInitializer.tsx). Если токен невалиден/истёк - бэкенд вернёт 401, и это уйдёт в rejected.
export const fetchMe = createAsyncThunk<User, void, { rejectValue: string }>(
    "auth/fetchMe",
    async (_, { rejectWithValue }) => {
        try {
            const { data } = await api.get<User>("/me");
            return data;
        } catch (error) {
            return rejectWithValue(extractErrorMessage(error, "Не авторизован"));
        }
    }
);

// PUT /api/profile/{id} - multipart/form-data, все поля опциональны, включая файл аватарки
export const updateProfile = createAsyncThunk<User, UpdateProfilePayload, { rejectValue: string }>(
    "auth/updateProfile",
    async ({ id, full_name, username, avatar }, { rejectWithValue }) => {
        try {
            const formData = new FormData();
            if (full_name) formData.append("full_name", full_name);
            if (username) formData.append("username", username);
            if (avatar) formData.append("avatar", avatar);

            const { data } = await api.put<User>(`/profile/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            return data;
        } catch (error) {
            return rejectWithValue(extractErrorMessage(error, "Не удалось обновить профиль"));
        }
    }
);