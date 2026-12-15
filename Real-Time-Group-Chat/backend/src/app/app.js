import express from "express"
import { Server } from "socket.io"
import { createServer } from "node:http"
import authRouter from "../routes/auth.route.js"
import { socketAuth } from "../middlewares/socketAuth.middleware.js"
import cookieParser from "cookie-parser"
import userRouter from "../routes/user.routes.js"
import conversationRouter from "../routes/conversation.route.js";


const app = express()
const httpServer = createServer(app)


app.use(express.json())
app.use(cookieParser())


const io = new Server(httpServer);
io.use(socketAuth);

io.on("connection", (socket) => {

    const userId = socket.data.userId
    socket.join(`user:${userId}`)
    console.log("Connected:", userId);

    socket.on("disconnect", () => {
        console.log("Disconnected:", userId);
    });

})


app.use("/api", authRouter)
app.use("/api", userRouter);
app.use("/api", conversationRouter);



export default httpServer