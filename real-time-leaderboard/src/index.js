import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
const app = express();
import initialiseWebsocketInstance from '../websockets/websocket.js';
import {connectRedisServer} from './config/redisConfig.js'
import roomRoutes from './routes/room.routes.js';


app.use(express.json());
app.use(cors());
app.use('/api', roomRoutes);



const server=app.listen(3000,async() => {
  console.log("server is running on port 3000");
  await connectRedisServer();
})

initialiseWebsocketInstance(server);