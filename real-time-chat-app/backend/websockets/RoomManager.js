class RoomManager{
  constructor() {
    if (RoomManager.instance) return RoomManager.instance;

    this.rooms = new Map(); //roomId----><set<sockets>
    this.sockets = new Map();//sockets----> roomId;
    RoomManager.instance = this;
  }

  joinRoom(roomId,socket){
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, new Set());
    }
    
    this.rooms.get(roomId).add(socket);
    this.sockets.set(roomId);
    console.log(`user joined room with id ${roomId} totalConnections:${this.rooms.get(roomId).size}`)
  }

  leaveRoom(socket) {
    const roomId = this.sockets.get(socket);
    if (!roomId) return;

     const totalSockets=this.rooms.get(roomId);
     if(!totalSockets) return;

     totalSockets.delete(socket);
     if(totalSockets.size==0){
       this.rooms.delete(roomId);
    }
    this.sockets.delete(socket);

    console.log(`user left the room with id:${roomId} totalConnections:${this.rooms.get(roomId).size}`);
  }

  getRoomsTotalSocket(roomId) {
    return this.rooms.get(roomId);
  }

  getSocketRoomId(socket){
    return this.sockets.get(socket);
  }

  broadcast(roomId,senderSocket, data) {
    const parsedData = JSON.stringify(data);
    const totalRoomSockets = this.rooms.get(roomId);
    
    for(const socket of filteredTotalSockets){
      if(socket.readyState==socket.OPEN){
          if(socket!==senderSocket){
            socket.send(parsedData);
          }
      }
    }
  } 
}

export default new RoomManager();