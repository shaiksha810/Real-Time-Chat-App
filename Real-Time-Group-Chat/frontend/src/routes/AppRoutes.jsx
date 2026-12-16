import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ChatPage from '../features/chat/pages/ChatPage'
import Register from '../features/auth/pages/Register'
import Login from '../features/auth/pages/Login'
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { refreshSession } from "../features/chat/services/auth.service.js";
import { clearCredentials, setLoading } from "../features/auth/authSlice.js"
import ProtectedRoute from "./ProtectedRoute.jsx";
import PublicRoute from "./PublicRoute.jsx";

const AppRoutes = () => {

    const dispatch = useDispatch();

    async function restoreSession() {
        try {
            await refreshSession();
        } catch (error) {
            dispatch(clearCredentials());
        } finally {
            dispatch(setLoading(false));
        }
    }

    useEffect(() => {
        restoreSession();
    }, []);


    const router = createBrowserRouter([
        {
            element: <ProtectedRoute />,
            children: [
                {
                    path: "/",
                    element: <ChatPage />
                }
            ]
        },
        {
            element: <PublicRoute />,
            children: [
                {
                    path: "/login",
                    element: <Login />
                },
                {
                    path: "/register",
                    element: <Register />
                }
            ]
        }
    ])



    return <RouterProvider router={router} />
}

export default AppRoutes