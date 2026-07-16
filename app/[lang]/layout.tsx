import {ReactNode} from "react";
import NavBar from "@/components/NavBar";
import ReduxProvider from "@/globalRedux/provider";

export default function LangLayout({children}: { children: React.ReactNode }) {
    return (
        <>
            <ReduxProvider>
                <NavBar/>
                {children}
            </ReduxProvider>
        </>
    )
}