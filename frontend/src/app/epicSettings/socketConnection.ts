import { io } from "socket.io-client";


export const socket = io("http://localhost:3000/socialNetwork",
    {
        transports: ["websocket"],
    }
)

console.log(socket.connected);
