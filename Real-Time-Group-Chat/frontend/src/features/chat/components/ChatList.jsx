import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
    setConversations,
    setActiveConversation,
    setLoading,
    setError
} from "../chatSlice.js";

import { getConversations } from "../services/conversation.service.js";

import UserSearch from "../../users/components/UserSearch.jsx";

const ChatList = () => {

    const dispatch = useDispatch();

    const {
        conversations,
        loading,
        error,
        activeConversation
    } = useSelector(state => state.chat);

    const currentUser = useSelector(
        state => state.auth.user
    );

    const currentUserId = currentUser?.id ?? currentUser?._id;


    useEffect(() => {

        let cancelled = false;

        async function fetchConversations() {

            try {

                dispatch(setLoading(true));
                dispatch(setError(null));

                const response = await getConversations();

                if (!cancelled) {
                    dispatch(setConversations(
                        response.data.conversations
                    ));
                }

            } catch (error) {

                console.error("Fetch conversations error:", error);

                if (!cancelled) {
                    dispatch(setError(
                        error.response?.data?.message ||
                        "Failed to fetch conversations"
                    ));
                }

            } finally {

                if (!cancelled) {
                    dispatch(setLoading(false));
                }

            }
        }

        fetchConversations();

        return () => {
            cancelled = true;
        };

    }, [dispatch]);


    return (

        <section className="w-80 shrink-0 bg-[#111b21] border-r border-[#34454e] flex flex-col">

            {/* Header */}

            <div className="p-5">

                <h1 className="text-2xl font-bold">
                    Chats
                </h1>

            </div>


            {/* Search user */}

            <div className="px-4 pb-4">

                <UserSearch />

            </div>


            {/* Conversations */}

            <div className="flex-1 overflow-y-auto">


                {loading && (

                    <p className="p-4 text-sm text-[#8696a0]">
                        Loading conversations...
                    </p>

                )}


                {error && (

                    <p className="p-4 text-sm text-red-400">
                        {error}
                    </p>

                )}


                {!loading && !error && conversations.length === 0 && (

                    <p className="p-4 text-sm text-[#8696a0]">
                        No conversations yet
                    </p>

                )}


                {!loading && !error && conversations.map(conversation => {

                    const otherUser = conversation.members.find(
                        member => member._id !== currentUserId
                    );

                    const name = otherUser?.name || "Unknown user";


                    return (

                        <button
                            type="button"
                            key={conversation._id}

                            onClick={() =>
                                dispatch(setActiveConversation(conversation))
                            }

                            className={`w-full text-left flex items-center gap-3 px-4 py-4 cursor-pointer border-b border-[#26363e] ${
                                activeConversation?._id === conversation._id
                                    ? "bg-[#2a3942]"
                                    : "hover:bg-[#202c33]"
                            }`}
                        >

                            {/* Avatar */}

                            <div className="w-12 h-12 shrink-0 rounded-full bg-[#005c4b] flex items-center justify-center text-xl overflow-hidden">

                                {otherUser?.avatar ? (

                                    <img
                                        src={otherUser.avatar}
                                        alt={name}
                                        className="w-full h-full object-cover"
                                    />

                                ) : (

                                    name[0]?.toUpperCase()

                                )}

                            </div>


                            {/* Conversation details */}

                            <div className="flex-1 min-w-0">

                                <h3 className="font-medium truncate">
                                    {name}
                                </h3>

                                <p className="text-sm text-[#8696a0] truncate mt-1">

                                    {conversation.lastMessage?.content ||
                                        "Start a conversation"}

                                </p>

                            </div>

                        </button>

                    );

                })}

            </div>

        </section>

    );
};

export default ChatList;