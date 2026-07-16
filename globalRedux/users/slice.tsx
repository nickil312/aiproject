'use client'
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "./types";
import { registerUser, loginUser, fetchMe, updateProfile } from "./asyncActions";

interface AuthState {
    user: User | null;
    token: string | null;
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
}

// Токен читаем сразу при инициализации стора, если он уже был сохранён в браузере раньше
// (typeof window - защита от SSR, на сервере localStorage не существует)
const initialToken = typeof window !== "undefined" ? localStorage.getItem("token") : null;
// const initialToken =   localStorage.getItem("token") : null;

const initialState: AuthState = {
    user: null,
    token: initialToken,
    status: "idle",
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        // обычный (не async) reducer - выход из аккаунта, чистим и стор, и localStorage
        logout(state) {
            state.user = null;
            state.token = null;
            state.status = "idle";
            state.error = null;
            if (typeof window !== "undefined") {
                localStorage.removeItem("token");
            }
        },
        clearError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // ---- register ----
            .addCase(registerUser.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action: PayloadAction<{ token: string; user: User }>) => {
                state.status = "succeeded";
                state.user = action.payload.user;
                state.token = action.payload.token;
                if (typeof window !== "undefined") {
                    localStorage.setItem("token", action.payload.token);
                }
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload ?? "Ошибка регистрации";
            })

            // ---- login ----
            .addCase(loginUser.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action: PayloadAction<{ token: string; user: User }>) => {
                state.status = "succeeded";
                console.log("user___login",action.payload.user)
                state.user = action.payload.user;
                state.token = action.payload.token;
                if (typeof window !== "undefined") {
                    localStorage.setItem("token", action.payload.token);
                    console.log("user___login_token_set",action.payload.token)

                }
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload ?? "Ошибка входа";
            })

            // ---- fetchMe (проверка сохранённого токена при заходе на сайт) ----
            .addCase(fetchMe.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchMe.fulfilled, (state, action: PayloadAction<User>) => {
                state.status = "succeeded";
                state.user = action.payload;
            })
            .addCase(fetchMe.rejected, (state, action) => {
                // токен оказался невалиден/истёк - разлогиниваем и чистим localStorage
                state.status = "failed";
                state.user = null;
                state.token = null;
                state.error = action.payload ?? "Сессия истекла";
                if (typeof window !== "undefined") {
                    localStorage.removeItem("token");
                }
            })

            // ---- updateProfile ----
            .addCase(updateProfile.pending, (state) => {
                state.status = "loading";
            })
            .addCase(updateProfile.fulfilled, (state, action: PayloadAction<User>) => {
                state.status = "succeeded";
                state.user = action.payload;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload ?? "Не удалось обновить профиль";
            });
    },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;