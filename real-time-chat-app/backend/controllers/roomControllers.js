import crypto from 'crypto';
const Rooms = new Set();

export  async function createRoom(req, res) {
  try{
    const roomId = crypto.randomUUID().replace(/-/g, "");
    Rooms.add(roomId);
    return res.json(roomId);
  }
  catch(err){
    console.log("error while joining a room",err.message);
  }
}

export  function findRoom(roomId){
  return Rooms.has(roomId);
}