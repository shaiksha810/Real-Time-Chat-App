import { useEffect } from "react";
import { useSelector } from "react-redux";
import { MessageCircle } from "lucide-react";

import { socket } from "../../../lib/socket.js";

import Sidebar from "../components/Sidebar.jsx";
import ChatList from "../components/ChatList.jsx";
import ChatHeader from "../components/ChatHeader.jsx";
import MessageList from "../components/MessageList.jsx";
import MessageInput from "../components/MessageInput.jsx";


const ChatPage = () => {

    const activeConversation = useSelector(
        state => state.chat.activeConversation
    );

    const conversationId = activeConversation?._id;


    // Manage conversation room

    useEffect(() => {

        if (!conversationId) return;

        let cancelled = false;


        function joinConversation() {

            socket.timeout(5000).emit(

                "join_conversation",

                { conversationId },

                (error, response) => {

                    if (cancelled) return;

                    if (error) {

                        console.log("Room join timed out");

                        return;

                    }

                    if (!response?.success) {

                        console.log(response?.message);

                        return;

                    }

                    console.log(
                        "Room joined:",
                        response.conversationId
                    );

                }

            );

        }


        socket.on("connect", joinConversation);


        if (socket.connected) {

            joinConversation();

        }


        return () => {

            cancelled = true;

            socket.off("connect", joinConversation);

            if (socket.connected) {

                socket.emit("leave_conversation", {
                    conversationId
                });

            }

        };

    }, [conversationId]);


    return (

        <div className="h-dvh flex bg-[#0b141a] text-[#e9edef] overflow-hidden">

            <Sidebar />

            <ChatList />

            <main className="flex-1 min-w-0 min-h-0 flex flex-col">

                {activeConversation ? (

                    <>
                        <ChatHeader />

                        <MessageList key={conversationId} />

                        <MessageInput key={conversationId} />
                    </>

                ) : (

                    <div className="flex-1 flex items-center justify-center">
                        Select a conversation
                    </div>

                )}

            </main>
        </div>

    );

};

export default ChatPage;