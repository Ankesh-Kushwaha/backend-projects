import crypto from 'crypto';
const Rooms = new set();

export default async function createRoom(req, res) {
  try{
    const roomId = crypto.randomUUID().replace(/-/g, "");
    Rooms.set(roomId);
    return res.json(roomId);
  }
  catch(err){
    console.log("error while joining a room",err.message);
  }
}

export default function findRoom(roomId){
  return Rooms.get(roomId);
}