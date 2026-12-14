import express from "express"
import { Server } from "socket.io"
import { createServer } from "node:http"
import authRouter from "../routes/auth.route.js"
import { socketAuth } from "../middlewares/socketAuth.middleware.js"


const app = express()
const httpServer = createServer(app)


app.use(express.json())


const io = new Server(httpServer, {
    cors:{
        origin:"http://localhost:5173"
    }
})

io.use(socketAuth);


io.on("connection", (socket) => {
    console.log(socket.id);
    console.log("User ID:", socket.data.userId);
})


app.use("/api", authRouter)



export default httpServer