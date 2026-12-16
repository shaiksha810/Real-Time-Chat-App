import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { socket } from "./lib/socket.js";

import AppRoutes from "./routes/AppRoutes.jsx";

import {
    addMessage
} from "./features/chat/chatSlice.js";


const App = () => {

    const dispatch = useDispatch();

    const { isAuthenticated, loading } = useSelector(
        state => state.auth
    );


    useEffect(() => {

        if (loading || !isAuthenticated) return;


        function handleConnect() {

            console.log(
                "Socket connected:",
                socket.id
            );

        }


        function handleError(error) {

            console.log(
                "Socket error:",
                error.message
            );

        }


        // Receive new message

        function handleNewMessage(message) {

            console.log(
                "New message received:",
                message
            );

            dispatch(addMessage(message));

        }


        socket.on("connect", handleConnect);

        socket.on("connect_error", handleError);

        socket.on("new_message", handleNewMessage);


        socket.connect();


        return () => {

            socket.off("connect", handleConnect);

            socket.off("connect_error", handleError);

            socket.off("new_message", handleNewMessage);

            socket.disconnect();

        };


    }, [isAuthenticated, loading, dispatch]);


    return <AppRoutes />;

};

export default App;