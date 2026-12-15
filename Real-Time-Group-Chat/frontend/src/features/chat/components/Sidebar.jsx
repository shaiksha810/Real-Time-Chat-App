import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
    MessageCircle,
    Users,
    CircleUserRound,
    Settings,
    LogOut
} from "lucide-react";

import toast from "react-hot-toast";

import { logoutUser } from "../../auth/services/auth.service.js";
import { clearChat } from "../chatSlice.js";


const Sidebar = () => {

    const dispatch = useDispatch();

    const currentUser = useSelector(
        state => state.auth.user
    );

    const [loggingOut, setLoggingOut] = useState(false);


    async function handleLogout() {

        if (loggingOut) return;

        try {

            setLoggingOut(true);

            await logoutUser();

            dispatch(clearChat());

            toast.success("Logout successful");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Logout failed"
            );

        } finally {

            setLoggingOut(false);

        }

    }


    return (

        <aside className="w-16 shrink-0 bg-[#202c33] flex flex-col items-center py-5 border-r border-[#34454e]">


            <div className="flex flex-col gap-7">

                <button title="Chats">

                    <MessageCircle
                        className="text-[#25d366] cursor-pointer"
                    />

                </button>


                <button title="Groups">

                    <Users
                        className="text-[#8696a0] cursor-pointer hover:text-white"
                    />

                </button>


                <button title="Profile">

                    <CircleUserRound
                        className="text-[#8696a0] cursor-pointer hover:text-white"
                    />

                </button>

            </div>


            <div className="mt-auto flex flex-col items-center gap-7">

                <button title="Settings">

                    <Settings
                        className="text-[#8696a0] cursor-pointer hover:text-white"
                    />

                </button>


                <button
                    title="Logout"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="cursor-pointer text-[#8696a0] hover:text-red-400 disabled:opacity-40"
                >

                    <LogOut />

                </button>


                <div
                    title={currentUser?.name}
                    className="w-10 h-10 rounded-full bg-[#005c4b] flex items-center justify-center overflow-hidden"
                >

                    {currentUser?.avatar ? (

                        <img
                            src={currentUser.avatar}
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />

                    ) : (

                        currentUser?.name?.[0]?.toUpperCase() || "U"

                    )}

                </div>

            </div>

        </aside>

    );
};

export default Sidebar;