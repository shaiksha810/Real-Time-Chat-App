import { useState } from "react";
import { useSelector } from "react-redux";
import { Smile, Paperclip, Send } from "lucide-react";

const MessageInput = () => {

    const [message, setMessage] = useState("");

    const activeConversation = useSelector(
        state => state.chat.activeConversation
    );


    function handleSubmit(e) {

        e.preventDefault();

        const content = message.trim();

        if (!content || !activeConversation) return;


        const messageData = {
            conversationId: activeConversation._id,
            content,
            messageType: "text"
        };


        console.log("Message data:", messageData);


        setMessage("");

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
                onChange={e => setMessage(e.target.value)}
                placeholder="Type a message"
                autoComplete="off"
                className="flex-1 min-w-0 bg-[#2a3942] rounded-lg px-4 py-3 outline-none text-sm"
            />


            <button
                type="submit"
                disabled={!message.trim() || !activeConversation}
                aria-label="Send message"
                className="text-[#25d366] cursor-pointer disabled:opacity-40"
            >

                <Send size={23} />

            </button>

        </form>

    );
};

export default MessageInput;