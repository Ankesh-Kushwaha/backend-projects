import redis from '../config/redisConfig.js'

const rooms = new Map();

export const creatRoom = async(req,res) => {
   try{
     const username = req.body;
     if (!username) return res.json("user name required");
     const roomId = Math.random().toString(36).substring(2, 36);
     
     rooms.set(roomId, {
       roomId,
       createdBy: username,
     });

     return res.json(roomId);
   }
   catch(error){
     console.log('error while creating room:', error.message);
   } 
}

export const findRoom=async(roomId)=>{
  try {
    return rooms.has(roomId);
  }
  catch (err) {
    console.log("error while finding the room", err.message);
 }
}