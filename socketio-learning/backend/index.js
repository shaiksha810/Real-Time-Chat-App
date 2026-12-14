import express from "express"
import { createServer } from "node:http"
import { Server } from "socket.io"


const app = express()
const httpServer = createServer(app)



const io = new Server(httpServer, {
    cors:{
        origin:"http://localhost:5173"
    }
})


app.get("/", (req,res) => {
    res.send("server is running")
})


io.on("connection", (socket) => {

    socket.on("from client", (message) => {
        console.log(message)
        
        socket.broadcast.emit("backend", message);
    });

});




httpServer.listen(3000, () => {
    console.log("server is running on 3000");    
})
