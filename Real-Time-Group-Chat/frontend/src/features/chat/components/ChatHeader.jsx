import { Search, EllipsisVertical } from "lucide-react";
import { useSelector } from "react-redux";

const ChatHeader = () => {

    const activeConversation = useSelector(
        state => state.chat.activeConversation
    );

    const currentUser = useSelector(
        state => state.auth.user
    );

    const currentUserId = currentUser?.id ?? currentUser?._id;

    if (!activeConversation) return null;

    const otherUser = activeConversation.members.find(
        member => member._id !== currentUserId
    );

    const isGroup = activeConversation.type === "group";

    const name = isGroup
        ? activeConversation.name || "Group"
        : otherUser?.name || "Unknown user";

    const avatar = isGroup ? null : otherUser?.avatar;

    return (

        <header className="bg-[#202c33] px-5 py-3 flex items-center justify-between border-b border-[#34454e]">

            <div className="flex items-center gap-3 min-w-0">

                <div className="w-11 h-11 shrink-0 rounded-full bg-[#005c4b] flex items-center justify-center text-lg overflow-hidden">

                    {avatar ? (

                        <img
                            src={avatar}
                            alt={name}
                            className="w-full h-full object-cover"
                        />

                    ) : (

                        name[0]?.toUpperCase()

                    )}

                </div>

                <div className="min-w-0">

                    <h2 className="font-semibold truncate">
                        {name}
                    </h2>

                    <p className="text-xs text-[#8696a0] truncate">

                        {isGroup
                            ? `${activeConversation.members.length} members`
                            : otherUser?.email}

                    </p>

                </div>

            </div>

            <div className="flex gap-5 text-[#8696a0]">

                <Search className="cursor-pointer" />

                <EllipsisVertical className="cursor-pointer" />

            </div>

        </header>

    );
};

export default ChatHeader;