import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface User {
  socket: WebSocket,
  roomId: string,
}


let allSocket: User[] = [];

wss.on("connection", (socket) => {
  
  socket.on("message", (message) => {

    const parsedUserMessage = JSON.parse(message as unknown as string);

    if(parsedUserMessage.type === "join") {

      allSocket.push({
        socket,
        roomId: parsedUserMessage.payload.roomId
      })
    }

    if(parsedUserMessage.type === "chat") {
      const currentUserRoom = allSocket.find((e) => e.socket === socket)?.roomId;

      if(currentUserRoom) {
        allSocket.forEach((e) => {
          if (e.roomId === currentUserRoom && e.socket != socket) {
            e.socket.send(parsedUserMessage.payload.message);
          }
        })
      }
    }

  })

  socket.on("close", () => {
    allSocket = allSocket.filter((x) => x.socket !== socket)
  })
})