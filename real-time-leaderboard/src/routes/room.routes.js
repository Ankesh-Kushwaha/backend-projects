import express from 'express';
import { creatRoom } from "../controllers/RoomController.js";
const router = express.Router();


router.post('/create', creatRoom);
export default router;