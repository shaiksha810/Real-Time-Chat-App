import { useSelector } from "react-redux";
import { MessageCircle } from "lucide-react";

import Sidebar from "../components/Sidebar.jsx";
import ChatList from "../components/ChatList.jsx";
import ChatHeader from "../components/ChatHeader.jsx";
import MessageList from "../components/MessageList.jsx";
import MessageInput from "../components/MessageInput.jsx";


const ChatPage = () => {

    const activeConversation = useSelector(
        state => state.chat.activeConversation
    );


    return (

        <div className="h-dvh flex bg-[#0b141a] text-[#e9edef] overflow-hidden">


            <Sidebar />


            <ChatList />


            <main className="flex-1 min-w-0 flex flex-col">


                {activeConversation ? (

                    <>

                        <ChatHeader />

                        <MessageList />

                        <MessageInput
                            key={activeConversation._id}
                        />

                    </>

                ) : (

                    <div className="flex-1 flex flex-col items-center justify-center gap-4 text-[#8696a0] px-6">

                        <MessageCircle
                            size={80}
                            strokeWidth={1}
                        />

                        <h2 className="text-3xl font-light text-[#e9edef]">
                            Mini WhatsApp
                        </h2>

                        <p className="text-sm text-center">
                            Select a conversation to start chatting.
                        </p>

                        <p className="text-xs text-center">
                            Search for your friends using their email address.
                        </p>

                    </div>

                )}


            </main>

        </div>

    );
};

export default ChatPage;