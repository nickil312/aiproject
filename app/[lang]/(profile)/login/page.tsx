"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/globalRedux/Hooks";
import { loginUser } from "@/globalRedux/users/asyncActions";
import Link from "next/link";
import {useRouter} from "next/navigation";

export default function LoginForm() {
    const dispatch = useAppDispatch();
    const { status, error,user } = useAppSelector((state) => state.auth);

    const [login, setLogin] = useState("test@example.com");
    const [password, setPassword] = useState("supersecret");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(loginUser({ login, password }));
        router.push(`/en/profile`);

    };

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input value={login} onChange={(e) => setLogin(e.target.value)} placeholder="email или username" />
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="пароль" />
            <button type="submit" disabled={status === "loading"}>Войти</button>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
            {
                user !== null ? (
                    <>
                        {
                            user.username !== null || "" ? (
                                <>
                                    <p className="text-xl ">{user.username}</p>

                                </>
                            ) : (
                                <>
                                    <p className="text-xl ">name null</p>
                                </>

                            )
                        }
                    </>
                ) : (
                    <>
                        <p className="text-xl ">user null</p>
                    </>
                )


            }
        </>
    );
}