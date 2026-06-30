import express from 'express';
import { WebSocketServer } from 'ws';
import cors from 'cors';
const app = express();
import roomRouter from '../routes/room.routes.js';
import RoomManager from './RoomManager.js';
import MessageHandler from './MessageHandler.js';

const server=app.listen(3000,()=>{
  console.log(`server connected on port:3000 at ${new Date()}`);
})

app.use(cors());
app.use('/api', roomRouter);


const wss = new WebSocketServer({ server });

wss.on('connection', (socket) => {
  console.log("client connected");
      socket.on('error',(err)=>{
        console.log(err)
      });

  socket.on('message', (data) => {
      MessageHandler(socket,data);  
  });

  socket.on('close',()=>{
    RoomManager.leaveRoom(socket);
  })
})