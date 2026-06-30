import express from 'express';
import { WebSocketServer } from 'ws';
import cors from 'cors';
const app = express();

const server=app.listen(3000,()=>{
  console.log(`server connected on port:3000 at ${new Date()}`);
})

const wss = new WebSocketServer({ server });