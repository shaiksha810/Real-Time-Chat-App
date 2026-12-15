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
    addMessage,
    setLoading,
    setError,
    clearChat
} = chatSlice.actions;

export default chatSlice.reducer;