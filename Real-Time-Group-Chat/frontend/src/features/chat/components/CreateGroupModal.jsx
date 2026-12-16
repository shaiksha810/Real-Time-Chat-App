import { useState } from "react";
import { useDispatch } from "react-redux";

import {
    X,
    Search,
    Users,
    Plus,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";

import { searchUserByEmail } from "../services/user.service.js";
import { createGroupConversation } from "../services/conversation.service.js";
import { addConversation, setActiveConversation } from "../chatSlice.js";


const CreateGroupModal = ({ onClose }) => {

    const dispatch = useDispatch();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [user, setUser] = useState(null);

    const [selectedMembers, setSelectedMembers] = useState([]);

    const [searching, setSearching] = useState(false);

    const [creating, setCreating] = useState(false);



    // Search user

    async function handleSearch(e) {

        e.preventDefault();

        if (!email.trim() || searching || creating) return;

        try {

            setSearching(true);

            setUser(null);

            const response = await searchUserByEmail(
                email.trim()
            );

            setUser(response.data.user);

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "User not found"
            );

        } finally {

            setSearching(false);

        }

    }



    // Add selected member

    function handleAddMember() {

        if (!user) return;

        const exists = selectedMembers.some(
            member => member._id === user._id
        );

        if (exists) {

            toast.error("Member already selected");

            return;

        }


        setSelectedMembers(prev => [
            ...prev,
            user
        ]);


        setUser(null);

        setEmail("");

    }



    // Remove selected member

    function handleRemoveMember(userId) {

        setSelectedMembers(prev =>
            prev.filter(member => member._id !== userId)
        );

    }



    // Create group

    async function handleCreateGroup() {

        if (creating || searching) return;


        if (!name.trim()) {

            toast.error("Enter group name");

            return;

        }


        if (selectedMembers.length < 2) {

            toast.error("Select at least two members");

            return;

        }


        try {

            setCreating(true);


            const memberIds = selectedMembers.map(
                member => member._id
            );


            const response = await createGroupConversation(
                name.trim(),
                memberIds
            );


            const conversation =
                response.data.conversation;


            dispatch(addConversation(conversation));

            dispatch(setActiveConversation(conversation));


            toast.success("Group created successfully");

            onClose();


        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to create group"
            );

        } finally {

            setCreating(false);

        }

    }



    return (

        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">


            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="group-modal-title"
                className="w-full max-w-md max-h-[90dvh] overflow-y-auto bg-[#111b21] text-[#e9edef] rounded-xl border border-[#34454e] p-5 space-y-5"
            >


                {/* Header */}

                <div className="flex items-center justify-between">

                    <div className="flex items-center gap-3">

                        <Users className="text-[#25d366]" />

                        <h2
                            id="group-modal-title"
                            className="text-xl font-semibold"
                        >
                            Create Group
                        </h2>

                    </div>


                    <button
                        onClick={onClose}
                        disabled={creating}
                        aria-label="Close"
                        className="text-[#8696a0] cursor-pointer"
                    >
                        <X />
                    </button>

                </div>



                {/* Group name */}

                <div className="space-y-2">

                    <label
                        htmlFor="group-name"
                        className="text-sm text-[#8696a0]"
                    >
                        Group name
                    </label>

                    <input
                        id="group-name"
                        type="text"
                        value={name}
                        maxLength={50}
                        disabled={creating}
                        onChange={e => setName(e.target.value)}
                        placeholder="Enter group name"
                        className="w-full bg-[#202c33] rounded-lg px-4 py-3 outline-none focus:ring-1 focus:ring-[#25d366]"
                    />

                </div>



                {/* Search form */}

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
                        disabled={searching || creating}
                        onChange={e => {
                            setEmail(e.target.value);
                            setUser(null);
                        }}
                        placeholder="Search member by email"
                        className="flex-1 min-w-0 bg-transparent py-3 outline-none text-sm"
                        required
                    />

                    <button
                        type="submit"
                        disabled={searching || creating || !email.trim()}
                        className="text-[#25d366] text-sm cursor-pointer disabled:opacity-40"
                    >

                        {searching ? (
                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                            />
                        ) : (
                            "Search"
                        )}

                    </button>

                </form>



                {/* Search result */}

                {user && (

                    <div className="flex items-center gap-3 bg-[#202c33] rounded-lg p-3">

                        <div className="w-10 h-10 shrink-0 rounded-full bg-[#005c4b] flex items-center justify-center">

                            {user.name[0]?.toUpperCase()}

                        </div>


                        <div className="flex-1 min-w-0">

                            <h3 className="truncate">
                                {user.name}
                            </h3>

                            <p className="text-xs text-[#8696a0] truncate">
                                {user.email}
                            </p>

                        </div>


                        <button
                            onClick={handleAddMember}
                            disabled={creating}
                            aria-label="Add member"
                            className="text-[#25d366] cursor-pointer"
                        >
                            <Plus />
                        </button>

                    </div>

                )}



                {/* Selected members */}

                <div className="space-y-3">

                    <p className="text-sm text-[#8696a0]">

                        Selected members ({selectedMembers.length})

                    </p>


                    <div className="flex flex-wrap gap-2">

                        <div className="bg-[#005c4b] rounded-full px-3 py-2 text-xs">

                            You (Admin)

                        </div>


                        {selectedMembers.map(member => (

                            <div
                                key={member._id}
                                className="flex items-center gap-2 bg-[#202c33] rounded-full px-3 py-2 text-sm"
                            >

                                {member.name}

                                <button
                                    disabled={creating}
                                    aria-label={`Remove ${member.name}`}
                                    onClick={() =>
                                        handleRemoveMember(member._id)
                                    }
                                    className="text-[#8696a0] hover:text-red-400 cursor-pointer"
                                >
                                    <X size={15} />
                                </button>

                            </div>

                        ))}

                    </div>

                </div>



                {/* Create button */}

                <button
                    onClick={handleCreateGroup}
                    disabled={
                        creating ||
                        searching ||
                        !name.trim() ||
                        selectedMembers.length < 2
                    }
                    className="w-full flex justify-center items-center gap-2 bg-[#25d366] text-[#0b141a] font-semibold rounded-lg py-3 cursor-pointer disabled:opacity-40"
                >

                    {creating ? (

                        <>
                            <LoaderCircle
                                size={20}
                                className="animate-spin"
                            />

                            Creating...
                        </>

                    ) : (

                        "Create Group"

                    )}

                </button>

            </div>
        </div>
    );
};

export default CreateGroupModal;