import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { DBconnection } from './config/db.js';
import router from './routes/urlroutes.js'
import cors from 'cors';


const app = express();
app.use(express.json());
app.use(cors());


app.get('/health', (req, res) => {
  return res.status(200).json("server is healthy");
})

app.use('/url', router);


app.listen(3000, async() => {
  console.log(`server is running on http://localhost:3000`);
  DBconnection();
})
