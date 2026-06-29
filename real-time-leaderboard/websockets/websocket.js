import RoomManager from "./RoomManager.js";
import messageHandler from "./messageHandler.js";
import { WebSocketServer } from 'ws'

export default function  initialiseWebsocketInstance(server){
  const wss = new WebSocketServer({ server });
  
  wss.on('connection', (socket) => {
    console.log("client connected");
    socket.on('message', (message) => {
      messageHandler(socket, message);
    });

    socket.on('close', (socket) => {
      RoomManager.leaveRoom(socket);
      console.log('client DIsconnected');
    })
  })
}