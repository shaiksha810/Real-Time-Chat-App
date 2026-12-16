import { useState } from "react";
import { useSelector } from "react-redux";

import {
    Smile,
    Paperclip,
    Send,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";

import { socket } from "../../../lib/socket.js";


const MessageInput = () => {

    const [message, setMessage] = useState("");

    const [sending, setSending] = useState(false);


    const activeConversation = useSelector(
        state => state.chat.activeConversation
    );


    function handleSubmit(e) {

        e.preventDefault();

        const content = message.trim();


        if (
            !content ||
            !activeConversation ||
            sending
        ) return;


        if (!socket.connected) {

            toast.error("Socket is not connected");

            return;

        }


        const messageData = {

            conversationId: activeConversation._id,

            content,

            messageType: "text"

        };


        setSending(true);


        socket.timeout(5000).emit(

            "send_message",

            messageData,

            (error, response) => {

                setSending(false);


                if (error) {

                    toast.error(
                        "Message delivery not confirmed"
                    );

                    return;

                }


                if (!response?.success) {

                    toast.error(
                        response?.message ||
                        "Failed to send message"
                    );

                    return;

                }


                setMessage("");

            }

        );

    }


    return (

        <form
            onSubmit={handleSubmit}
            className="bg-[#202c33] p-3 flex items-center gap-4"
        >

            <Smile
                className="text-[#8696a0] cursor-pointer shrink-0"
            />

            <Paperclip
                className="text-[#8696a0] cursor-pointer shrink-0"
            />


            <input
                type="text"
                value={message}
                disabled={sending}
                maxLength={2000}
                onChange={e => setMessage(e.target.value)}
                placeholder="Type a message"
                autoComplete="off"
                className="flex-1 min-w-0 bg-[#2a3942] rounded-lg px-4 py-3 outline-none text-sm"
            />


            <button
                type="submit"
                disabled={
                    !message.trim() ||
                    !activeConversation ||
                    sending
                }
                aria-label="Send message"
                className="text-[#25d366] cursor-pointer disabled:opacity-40"
            >

                {sending ? (

                    <LoaderCircle
                        size={23}
                        className="animate-spin"
                    />

                ) : (

                    <Send size={23} />

                )}

            </button>

        </form>

    );

};

export default MessageInput;