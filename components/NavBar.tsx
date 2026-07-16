'use client'
import {useAppSelector} from "@/globalRedux/Hooks";
import Link from "next/link";

export default function NavBar() {
    const { status, user } = useAppSelector((state) => state.auth);

    return(
        <div className="flex-1 flex flex-wrap items-center justify-between max-h-[50px] px-[20px] py-[10px]">
            <p>SuperSity</p>
            <div className="flex items-center gap-3">
                {/*<p>Avatar</p>*/}
                {/*<img className="w-12 h-12 rounded-full" src="avatar.png" alt="profile"/>*/}
                {
                    user !== null ? (
                        <>
                            {
                                user.username !== null || "" ? (
                                    <Link href={`/en/profile`} className="flex items-center gap-3">
                                        <img className="w-8 h-8 rounded-full"
                                             src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${user.avatar_full}`}
                                             alt="profile"/>
                                        <p className="text-xl ">{user.username}</p>

                                    </Link>
                                ) : (
                                    <Link href={`/en/login`}>

                                    <p className="text-xl ">name null</p>
                                    </Link>

                                )
                            }
                        </>
                    ) : (
                        <>
                            <Link href={`/en/login`}>

                                <p className="text-xl ">Login</p>
                            </Link>
                        </>
                    )


                }

            </div>
        </div>
    )
}