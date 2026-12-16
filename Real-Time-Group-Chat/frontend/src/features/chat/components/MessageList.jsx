import { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import MessageBubble from "./MessageBubble.jsx";
import { getMessages } from "../services/message.service.js";
import { mergeMessages } from "../chatSlice.js";
import { socket } from "../../../lib/socket.js";

const MessageList = () => {

    const dispatch = useDispatch();
    const bottomRef = useRef(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { messages, activeConversation } = useSelector(
        state => state.chat
    );

    const currentUser = useSelector(
        state => state.auth.user
    );

    const conversationId = activeConversation?._id;

    const currentUserId = currentUser?.id ?? currentUser?._id;


    useEffect(() => {

        if (!conversationId) return;

        let cancelled = false;
        let requestId = 0;

        async function fetchMessages() {

            const currentRequest = ++requestId;

            try {

                setLoading(true);
                setError("");

                const response = await getMessages(conversationId);

                if (!cancelled && currentRequest === requestId) {

                    dispatch(mergeMessages({
                        conversationId,
                        messages: response.data.messages
                    }));

                }

            } catch (error) {

                if (!cancelled && currentRequest === requestId) {

                    setError(
                        error.response?.data?.message ||
                        "Failed to fetch messages"
                    );

                }

            } finally {

                if (!cancelled && currentRequest === requestId) {
                    setLoading(false);
                }

            }
        }

        fetchMessages();

        socket.on("connect", fetchMessages);

        return () => {

            cancelled = true;

            socket.off("connect", fetchMessages);

        };

    }, [conversationId, dispatch]);


    useEffect(() => {

        if (!loading) {

            bottomRef.current?.scrollIntoView({
                behavior: "smooth"
            });

        }

    }, [messages, loading]);


    return (

        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-5">

            {loading && (
                <p className="text-center text-sm text-[#8696a0]">
                    Loading messages...
                </p>
            )}

            {error && (
                <p className="text-center text-sm text-red-400">
                    {error}
                </p>
            )}

            {!loading && !error && messages.length === 0 && (

                <div className="h-full flex items-center justify-center">

                    <p className="text-sm text-[#8696a0]">
                        No messages yet. Start a conversation!
                    </p>

                </div>

            )}

            <div className="flex flex-col gap-3">

                {messages.map(message => {

                    const senderId =
                        message.senderId?._id ?? message.senderId;

                    const isMine = String(senderId) === String(currentUserId);

                    const time = new Date(
                        message.createdAt
                    ).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit"
                    });

                    return (

                        <MessageBubble
                            key={message._id}
                            message={{
                                ...message,
                                isMine,
                                time
                            }}
                        />

                    );

                })}

                <div ref={bottomRef} />

            </div>

        </div>

    );
};

export default MessageList;