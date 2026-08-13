# doomsday-chat

A real-time WebSocket-based chat application with room support.

## Features

- **Room-based messaging**: Users can join specific rooms and chat with others in the same room
- **Real-time communication**: Built with WebSocket (ws) for instant message delivery
- **React frontend**: Modern UI with Vite and React
- **Node.js backend**: Express-like WebSocket server

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, WebSocket (ws library)

## Getting Started

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Message Protocol

Messages are sent as JSON with the following structure:

- **Join room**: `{ type: "join", payload: { roomId: "room_name" } }`
- **Send message**: `{ type: "chat", payload: { message: "Hello!" } }`

## Project Structure

```
websockets/
├── backend/
│   ├── src/
│   │   └── index.ts      # WebSocket server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── pages/
│   │   │   └── Room.tsx
│   │   └── ...
│   └── package.json
└── README.md
```
