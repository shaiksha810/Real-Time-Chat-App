import { io } from "socket.io-client";
import { store } from "../store/store.js";

export const socket = io(

    import.meta.env.VITE_SOCKET_URL || window.location.origin,

    {
        autoConnect: false,

        auth: (callback) => {
            callback({ token: store.getState().auth.accessToken })
        }
    }

)