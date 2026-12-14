import jwt from "jsonwebtoken";
import { parseCookie } from "cookie";

export function socketAuth(socket, next) {

    try {

        const cookies = parseCookie(socket.handshake.headers.cookie || "");
        console.log("cookies:", cookies);
        
        
        const token = cookies.accessToken;
        console.log("token:", token);
        
        
        if (!token) {
            return next(new Error("Unauthorized"));
        }
        
        const decoded = jwt.verify(
            token,
            process.env.ACCESS_TOKEN
        );
        console.log("decoded:", decoded)
        
        socket.data.userId = decoded.id;

        next();

    } catch (error) {

        next(new Error("Invalid or expired token"));

    }
}