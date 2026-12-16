import { createSlice } from "@reduxjs/toolkit";


const initialState = {

    conversations: [],

    activeConversation: null,

    messages: [],

    loading: false,

    error: null

};


const chatSlice = createSlice({

    name: "chat",

    initialState,

    reducers: {
        setConversations: (state, action) => {
            state.conversations = action.payload;
        },


        addConversation: (state, action) => {

            const conversation = action.payload;
            const exists = state.conversations.some(
                item => item._id === conversation._id
            );
            if (!exists) {
                state.conversations.unshift(conversation);
            }
        },


        setActiveConversation: (state, action) => {
            if (
                state.activeConversation?._id !==
                action.payload?._id
            ) {
                state.messages = [];
            }
            state.activeConversation = action.payload;
        },


        setMessages: (state, action) => {
            state.messages = action.payload;
        },


        // Merge previous and live messages
        mergeMessages: (state, action) => {

            const { conversationId, messages } = action.payload;


            if (
                state.activeConversation?._id !== conversationId
            ) return;


            const messageMap = new Map();


            for (const message of messages) {
                messageMap.set(message._id, message);
            }

            for (const message of state.messages) {
                messageMap.set(message._id, message);
            }


            state.messages = Array.from(messageMap.values())
                .sort((a, b) => {

                    const difference =
                        new Date(a.createdAt) -
                        new Date(b.createdAt);

                    return difference ||
                        a._id.localeCompare(b._id);
                });

        },


        addMessage: (state, action) => {
            const message = action.payload;


            if (
                message.conversationId ===
                state.activeConversation?._id
            ) {
                const exists = state.messages.some(
                    item => item._id === message._id
                );
                if (!exists) {
                    state.messages.push(message);
                }
            }


            const index = state.conversations.findIndex(
                item => item._id === message.conversationId
            );


            if (index !== -1) {
                const conversation = state.conversations[index];
                conversation.lastMessage = message;
                conversation.updatedAt = message.createdAt;
                state.conversations.splice(index, 1);
                state.conversations.unshift(conversation);
            }
        },


        setLoading: (state, action) => {
            state.loading = action.payload;
        },


        setError: (state, action) => {
            state.error = action.payload;
        },

        clearChat: () => initialState
    }

});


export const {
    setConversations,
    addConversation,
    setActiveConversation,
    setMessages,
    mergeMessages,
    addMessage,
    setLoading,
    setError,
    clearChat
} = chatSlice.actions;


export default chatSlice.reducer;