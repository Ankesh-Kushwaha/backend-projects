import RoomManager from "./RoomManager.js";
import { findRoom } from '../controllers/roomControllers.js';

export default async function messageHandler(socket ,message){
  try {
    const data = JSON.parse(message);
    console.log('message handler hit');

    switch (data.type) {
        
      case "JOIN_ROOM":
      {
        const room =findRoom(data.roomId);
        if(!room){
           socket.send(JSON.stringify({
            type:"ERROR",
            message:"no room found",
           }));
          return;
        }

        if(RoomManager.sockets.has(socket)){
          socket.send(JSON.stringify({
            type: "SUCCESS",
            message: "user joined already",
          }));
          return;
      } 

        RoomManager.joinRoom(data.roomId,socket);
        socket.send(JSON.stringify({
          type:"SUCCESS",
          message:"user joined the room successfully"
        }));
          break;
      };
      
      case "TYPING":
      {
          RoomManager.broadcast(data.roomId, socket, `${data.username} is typing`); 
          break;
      }

      default:{
        RoomManager.broadcast(data.roomId, socket, data.message);
      }
    }
  }
  catch(err){
    console.log("error in messageHandler", err.message);
  }
};