import { api } from "../../../lib/axios.js";
import { store } from "../../../store/store.js";
import { clearCredentials, setCredentials } from "../../auth/authSlice.js";

export async function registerUser(data) {
    const response = await api.post("/auth/register", data);
    const { user, accessToken } = response.data.data;

    store.dispatch(setCredentials({
        user,
        accessToken
    }));
    return response.data;
}



export async function loginUser(data) {
    const response = await api.post("/auth/login", data);
    const { user, accessToken } = response.data.data;

    store.dispatch(setCredentials({
        user,
        accessToken
    }));
    return response.data;
}



export async function refreshSession() {
    const response = await api.post("/auth/refresh");
    const { user, accessToken } = response.data.data;

    store.dispatch(setCredentials({
        user,
        accessToken
    }));
    return response.data;
}


export async function logoutUser() {
    const response = await api.post("/auth/logout");
    store.dispatch(clearCredentials());
     return response.data;
    // console.log(response)
}


export async function getProfile() {
    const response = await api.get("/auth/me");
    console.log(response)
}