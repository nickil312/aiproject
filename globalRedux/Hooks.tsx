import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// Используй эти хуки вместо обычных useDispatch/useSelector из react-redux -
// они уже знают типы твоего стора, автодополнение и проверка типов будут работать сразу.
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;