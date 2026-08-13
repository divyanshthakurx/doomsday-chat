import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let allSocket = [];
wss.on("connection", (socket) => {
    socket.on("message", (message) => {
        const parsedUserMessage = JSON.parse(message);
        if (parsedUserMessage.type === "join") {
            allSocket.push({
                socket,
                roomId: parsedUserMessage.payload.roomId
            });
        }
        if (parsedUserMessage.type === "chat") {
            const currentUserRoom = allSocket.find((e) => e.socket === socket)?.roomId;
            if (currentUserRoom) {
                allSocket.forEach((e) => {
                    if (e.roomId === currentUserRoom) {
                        e.socket.send(parsedUserMessage.payload.message);
                    }
                });
            }
        }
    });
    socket.on("close", () => {
        allSocket = allSocket.filter((x) => x.socket !== socket);
    });
});
//# sourceMappingURL=index.js.map