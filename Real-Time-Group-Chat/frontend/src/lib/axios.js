import axios from "axios";
import { store } from "../store/store.js";
import { setAccessToken, clearCredentials } from "../features/auth/authSlice.js";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
});


const refreshApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
});


let refreshPromise = null;

// Request Interceptor
api.interceptors.request.use(
    (config) => {

        const accessToken = store.getState().auth.accessToken;
        // console.log(accessToken);

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    },

    (error) =>{
        // console.log("axios request error", error);        
        Promise.reject(error)
    } 
);



// Response Interceptor
api.interceptors.response.use(

    (response) => response,

    async (error) => {

        console.log("axios response error:", error);
        const originalRequest = error.config;

        const excludedRoutes = [
            "/auth/login",
            "/auth/register",
            "/auth/refresh",
            "/auth/logout"
        ];

        if(!originalRequest || error.response?.status !== 401 || originalRequest._retry || excludedRoutes.includes(originalRequest.url)){
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {

            if (!refreshPromise) {

                refreshPromise = refreshApi.post("/auth/refresh")
                

                    .then((response) => {
                        const newAccessToken = response.data.data.accessToken;
                        store.dispatch(setAccessToken(newAccessToken));
                        return newAccessToken;

                    })
                    .finally(() => refreshPromise = null);
            }

            const newAccessToken = await refreshPromise;

            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return api(originalRequest);

        } catch (refreshError) {

            console.log("refresherror", refreshError)
            store.dispatch(clearCredentials());
            return Promise.reject(refreshError);
        }
    }
);