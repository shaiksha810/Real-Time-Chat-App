import { api } from "../../../lib/axios.js";


// Create private conversation

export async function createPrivateConversation(receiverId) {

    const response = await api.post("/conversations/private", {
        receiverId
    });

    return response.data;
}


// Get all conversations

export async function getConversations() {

    const response = await api.get("/conversations");

    return response.data;
}