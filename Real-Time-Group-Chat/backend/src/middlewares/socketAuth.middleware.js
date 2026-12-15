import jwt from "jsonwebtoken";

export function socketAuth(socket, next) {

    try {

        const token = socket.handshake.auth.token;
        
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