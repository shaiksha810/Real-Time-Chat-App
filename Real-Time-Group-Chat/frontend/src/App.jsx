import { useEffect } from "react";
import { socket } from "./lib/socket.js";
import { useSelector } from "react-redux";
import AppRoutes from "./routes/AppRoutes.jsx";

const App = () => {

    const { isAuthenticated, loading } = useSelector(
        state => state.auth
    );

    useEffect(() => {

        if (loading || !isAuthenticated) return;

        function handleConnect() {
            console.log("Socket connected:", socket.id);
        }

        function handleError(error) {
            console.log("Socket error:", error.message);
        }

        socket.on("connect", handleConnect);
        socket.on("connect_error", handleError);

        socket.connect();

        return () => {
            socket.off("connect", handleConnect);
            socket.off("connect_error", handleError);

            socket.disconnect();
        };

    }, [isAuthenticated, loading]);

    return <AppRoutes />;
};

export default App;