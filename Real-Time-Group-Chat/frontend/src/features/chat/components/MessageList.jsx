import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import MessageBubble from "./MessageBubble.jsx";

const MessageList = () => {

    const messages = useSelector(
        state => state.chat.messages
    );

    const currentUser = useSelector(
        state => state.auth.user
    );

    const currentUserId = currentUser?.id ?? currentUser?._id;

    const bottomRef = useRef(null);


    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages]);


    return (

        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-5 space-y-4">

            {messages.length === 0 && (

                <div className="h-full flex items-center justify-center">

                    <p className="text-sm text-[#8696a0]">
                        No messages yet. Start a conversation!
                    </p>

                </div>

            )}


            {messages.map(message => {

                const senderId =
                    message.senderId?._id ?? message.senderId;

                const isMine = senderId === currentUserId;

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

    );
};

export default MessageList;