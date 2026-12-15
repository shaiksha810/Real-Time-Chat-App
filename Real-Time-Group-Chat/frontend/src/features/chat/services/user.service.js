import { api } from "../../../lib/axios.js";

export async function searchUserByEmail(email) {

    const response = await api.get("/users/search", {
        params: { email }
    });

    return response.data;
}