import { useState } from "react";
import { useDispatch } from "react-redux";
import { Search, MessageCircle, LoaderCircle } from "lucide-react";
import { searchUserByEmail } from "../../auth/services/auth.service.js";
import { createPrivateConversation, getConversations} from "../../chat/services/conversation.service.js";
import { addConversation, setActiveConversation} from "../../chat/chatSlice.js";


const UserSearch = () => {

    const dispatch = useDispatch();

    const [email, setEmail] = useState("");
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [creating, setCreating] = useState(false);
    const [error, setError] = useState("");


    // Search user by email

    async function handleSearch(e) {

        e.preventDefault();

        if (!email.trim() || loading || creating) return;

        try {

            setLoading(true);
            setError("");
            setUser(null);

            const response = await searchUserByEmail(email.trim());

            setUser(response.data.user);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to search user"
            );

        } finally {

            setLoading(false);

        }
    }


    // Create private conversation

    async function handleStartChat(receiverId) {

        if (creating) return;

        try {

            setCreating(true);
            setError("");

            const response =
                await createPrivateConversation(receiverId);

            const conversationId =
                response.data.conversation._id;


            const result = await getConversations();

            const conversation =
                result.data.conversations.find(
                    item => item._id === conversationId
                );


            if (!conversation) {
                throw new Error("Conversation not found");
            }


            dispatch(addConversation(conversation));

            dispatch(setActiveConversation(conversation));


            setUser(null);
            setEmail("");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                error.message ||
                "Failed to create conversation"
            );

        } finally {

            setCreating(false);

        }
    }


    return (

        <div className="space-y-3">

            {/* Search Form */}

            <form
                onSubmit={handleSearch}
                className="flex items-center gap-2 bg-[#202c33] rounded-lg px-3"
            >

                <Search
                    size={18}
                    className="text-[#8696a0] shrink-0"
                />

                <input
                    type="email"
                    value={email}
                    disabled={loading || creating}
                    onChange={e => {
                        setEmail(e.target.value);
                        setUser(null);
                        setError("");
                    }}
                    placeholder="Search by email"
                    className="w-full min-w-0 bg-transparent py-3 outline-none text-sm"
                    required
                />

                <button
                    type="submit"
                    disabled={loading || creating || !email.trim()}
                    className="text-[#25d366] text-sm cursor-pointer disabled:opacity-40"
                >

                    {loading ? (
                        <LoaderCircle
                            size={18}
                            className="animate-spin"
                        />
                    ) : (
                        "Search"
                    )}

                </button>

            </form>


            {/* Error Message */}

            {error && (

                <p className="text-red-400 text-xs px-2">
                    {error}
                </p>

            )}


            {/* Search Result */}

            {user && (

                <button
                    type="button"
                    disabled={creating}
                    onClick={() => handleStartChat(user._id)}
                    className="w-full flex items-center gap-3 p-3 bg-[#202c33] hover:bg-[#2a3942] rounded-lg cursor-pointer text-left disabled:opacity-50"
                >

                    <div className="w-11 h-11 shrink-0 rounded-full bg-[#005c4b] flex items-center justify-center text-lg">

                        {user.name[0]?.toUpperCase()}

                    </div>


                    <div className="flex-1 min-w-0">

                        <h3 className="font-medium truncate">
                            {user.name}
                        </h3>

                        <p className="text-xs text-[#8696a0] truncate">
                            {user.email}
                        </p>

                    </div>


                    {creating ? (

                        <LoaderCircle
                            size={20}
                            className="animate-spin text-[#25d366]"
                        />

                    ) : (

                        <MessageCircle
                            size={20}
                            className="text-[#25d366]"
                        />

                    )}

                </button>

            )}

        </div>

    );

};

export default UserSearch;