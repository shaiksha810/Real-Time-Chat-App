import {
    MessageSquarePlus,
    EllipsisVertical
} from "lucide-react";

import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
    setConversations,
    setActiveConversation,
    setLoading,
    setError
} from "../chatSlice.js";

// import { getConversations } from "../services/conversation.service.js";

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

            <div className="p-5 flex items-center justify-between">

                <h1 className="text-2xl font-bold">
                    Chats
                </h1>

                <div className="flex gap-4 text-[#8696a0]">

                    <MessageSquarePlus className="cursor-pointer" />

                    <EllipsisVertical className="cursor-pointer" />

                </div>

            </div>


            {/* User Search */}

            <div className="px-4">
                <UserSearch />
            </div>


            {/* Filters */}

            <div className="flex gap-2 p-4">

                {["All", "Unread", "Groups"].map((filter, index) => (

                    <button
                        key={filter}
                        className={`px-4 py-1 rounded-full text-sm cursor-pointer ${
                            index === 0
                                ? "bg-[#005c4b] text-[#25d366]"
                                : "border border-[#34454e] text-[#8696a0]"
                        }`}
                    >
                        {filter}
                    </button>

                ))}

            </div>


            {/* Conversation List */}

            <div className="flex-1 overflow-y-auto">


                {/* Loading State */}

                {loading && (
                    <p className="p-4 text-[#8696a0] text-sm">
                        Loading conversations...
                    </p>
                )}


                {/* Error State */}

                {error && (
                    <p className="p-4 text-red-400 text-sm">
                        {error}
                    </p>
                )}


                {/* Empty State */}

                {!loading && !error && conversations.length === 0 && (

                    <p className="p-4 text-[#8696a0] text-sm">
                        No conversations yet
                    </p>

                )}


                {/* Actual Conversations */}

                {!loading && !error && conversations.map(conversation => {

                    const otherUser = conversation.members.find(
                        member => member._id !== currentUserId
                    );

                    const name = conversation.type === "group"
                        ? conversation.name || "Group"
                        : otherUser?.name || "Unknown user";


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

                            <div className="w-12 h-12 shrink-0 rounded-full bg-[#005c4b] flex items-center justify-center text-xl">

                                {name[0]?.toUpperCase()}

                            </div>


                            {/* Conversation Details */}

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