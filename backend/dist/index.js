import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let userCount = 0;
let allSocket = [];
wss.on("connection", (socket) => {
    allSocket.push(socket);
    console.log("user connected");
    userCount++;
    console.log("no of users #", userCount);
    // brodcast message to all in room
    socket.on("message", (e) => {
        console.log(`message recieved # ${e.toString()} from user`);
        allSocket.forEach((s) => {
            if (s != socket) {
                s.send("message from the server # " + e.toString());
            }
        });
    });
});
//# sourceMappingURL=index.js.map