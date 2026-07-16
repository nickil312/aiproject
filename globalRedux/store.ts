'use client'
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./users/slice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
    },
});

// Типы стора - нужны для типизированных хуков useAppDispatch/useAppSelector (см. hooks.ts)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;