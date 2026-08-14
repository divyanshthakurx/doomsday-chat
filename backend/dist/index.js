import { WebSocketServer, WebSocket, } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let allSockets = [];
wss.on("connection", (socket) => {
    console.log("Connection established");
    socket.on("message", (rawMessage) => {
        try {
            const data = JSON.parse(rawMessage.toString());
            // 1. Handle Room Joining
            if (data.type === "join" && data.payload.roomId) {
                const existingUser = allSockets.find((u) => u.socket === socket);
                if (existingUser) {
                    existingUser.roomId = data.payload.roomId; // Update existing room
                }
                else {
                    allSockets.push({
                        socket: socket,
                        roomId: data.payload.roomId,
                    });
                }
            }
            // 2. Handle Chat Messaging
            if (data.type === "chat" && data.payload.message) {
                const currentUser = allSockets.find((u) => u.socket === socket);
                console.log("Sender Room:", currentUser?.roomId);
                console.log("All connected users:", allSockets.map(u => ({ roomId: u.roomId, readyState: u.socket.readyState })));
                if (currentUser?.roomId) {
                    allSockets.forEach((user) => {
                        if (user.roomId === currentUser.roomId &&
                            user.socket.readyState === WebSocket.OPEN) {
                            user.socket.send(data.payload.message);
                        }
                    });
                }
            }
        }
        catch (err) {
            console.error("Failed to parse message:", err);
        }
    });
    socket.on("close", () => {
        allSockets = allSockets.filter((u) => u.socket !== socket);
    });
    socket.on("error", (err) => {
        console.error("Socket error:", err);
    });
});
//# sourceMappingURL=index.js.map