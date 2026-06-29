class RoomManager{
  constructor() {
    this.rooms = new Map(); //roomId->set<sockets >
    this.sockets = new Map(); //sockets -> roomId;
  }
  
  joinRoom(roomId,socket) {
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, new Set());
    }

    this.rooms.get(roomId).add(socket);
    this.sockets.set(socket, roomId);
    console.log(`user joined room successfully:`, this.rooms.get(roomId).size);
  }

  leaveRoom(socket) {
    const roomId = this.sockets.get(socket);
    if (!roomId) return;

    const totalSockets = this.rooms.get(roomId);
    if (!totalSockets) return;

    totalSockets.delete(socket);
    if (totalSockets.size == 0) {
      this.rooms.delete(roomId);
    }

    this.sockets.delete(socket);

    console.log(`user left roomId:${roomId}`);
  }

  getRoomsTotalSockets(roomId) {
    return this.rooms.get(roomId);
  }

  getSocketsRoom(socket) {
    return this.sockets.get(soket);
  }

  broadcast(roomId, data) {
    console.log("message broadcasting");
    const sockets = this.rooms.get(roomId);
    if (!sockets) return;
    const message = JSON.stringify(data);
    for (const socket of sockets) {
      if (socket.readyState === socket.OPEN) {
        socket.send(message);
       }
    }
  }

};

export default new RoomManager();