"use client";

import { Provider } from "react-redux";
import { store } from "./store";

// Next.js App Router рендерит layout по умолчанию на сервере, а <Provider> из
// react-redux использует React Context, который работает только на клиенте -
// поэтому этот файл целиком помечен "use client" и просто оборачивает children.
export default function ReduxProvider({ children }: { children: React.ReactNode }) {
    return <Provider store={store}>{children}</Provider>;
}