import express from "express"
import path from "node:path"
import { Server } from "socket.io"
import { createServer } from "node:http"
import authRouter from "../routes/auth.route.js"
import { socketAuth } from "../middlewares/socketAuth.middleware.js"
import cookieParser from "cookie-parser"
import userRouter from "../routes/user.routes.js"
import conversationRouter from "../routes/conversation.route.js";
import { registerConversationEvents } from "../sockets/conversation.socket.js";
import { registerMessageEvents } from "../sockets/message.socket.js";


const app = express()
const httpServer = createServer(app)

app.use(express.json())
app.use(cookieParser())

const io = new Server(httpServer);
io.use(socketAuth);


io.on("connection", (socket) => {

    const userId = socket.data.userId;

    socket.join(`user:${userId}`);

    console.log("User connected:", userId);

    registerConversationEvents(socket);
    registerMessageEvents(io, socket);

    socket.on("disconnect", () => {
        console.log("User disconnected:", userId);
    });

});


app.use("/api", authRouter)
app.use("/api", userRouter);
app.use("/api", conversationRouter);


// NEW: Serve frontend production build

const frontendPath = path.resolve(
    import.meta.dirname,
    "../../../frontend/dist"
);

app.use(express.static(frontendPath));

app.get(/^(?!\/(?:api|socket\.io)(?:\/|$)).*$/, (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});


export default httpServer
