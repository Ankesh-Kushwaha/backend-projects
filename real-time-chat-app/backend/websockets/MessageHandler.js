import RoomManager from "./RoomManager.js";

export default async function messageHandler(socket ,message){
  try {
       const data=JSON.parse(message);

    switch (data.type) {
        
      case "JOIN_ROOM":
      {
        
      }
      
      case "TYPING":
      {
          
      }
    }
  }
  catch(err){

  }
}