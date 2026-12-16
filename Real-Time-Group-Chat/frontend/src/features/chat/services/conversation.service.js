import { api } from "../../../lib/axios.js";

export async function createPrivateConversation(receiverId) {

    const response = await api.post(
        "/conversations/private",
        { receiverId }
    );

    return response.data;
}

export async function getConversations() {

    const response = await api.get("/conversations");

    return response.data;
}