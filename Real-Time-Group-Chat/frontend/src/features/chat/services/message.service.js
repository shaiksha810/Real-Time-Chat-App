import { api } from "../../../lib/axios.js";


export async function getMessages(conversationId) {

    const response = await api.get(
        `/conversations/${conversationId}/messages`
    );

    return response.data;

}