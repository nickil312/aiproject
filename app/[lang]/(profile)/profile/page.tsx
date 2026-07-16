"use client";

import {useAppSelector} from "@/globalRedux/Hooks";

export default function ProfilePage() {
    const { status, user } = useAppSelector((state) => state.auth);

    return (
        <div className="flex-1 flex-col sm:px-5 sm:py-4 px-2 py-2 space-y-3">
            <p className="text-3xl font-bold mb-2">Profile</p>
            {
                user !== null ? (
                    <>
                        {
                            user.username !== null || "" ? (
                                <>
                                    <p className="text-xl ">{user.username}</p>
                                    <img className="w-[205px] h-[205px] rounded-full"
                                         src={`${process.env.NEXT_PUBLIC_IMAGE_URL}${user.avatar_full}`} alt="profile"/>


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
            <p className="text-xl ">email</p>
            <p className="text-xl ">name</p>
        </div>
    )
}