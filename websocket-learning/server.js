import { WebSocketServer } from "ws"


const ws = new WebSocketServer({
    port:8080
})

console.log(ws.clients.size)

ws.on("connection", (socket) => {

    socket.send("Welcome to WebSocket server")

    socket.on("message", (message) => {
        let userMessage = message.toString()
        console.log(userMessage)
        
        socket.send("from server:",message)
    })

    socket.on("close", () => {
        console.log("Client disconnected");
    });

    socket.on("error", (error) => {
        console.error(error);
    });

})

console.log("websocket is running on port 8080");



