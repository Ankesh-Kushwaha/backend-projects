class RoomManager {
  constructor() {
    if (RoomManager.instance) {
      return RoomManager.instance;
    }

    // roomId -> Set<WebSocket>
    this.rooms = new Map();

    // WebSocket -> roomId
    this.sockets = new Map();

    RoomManager.instance = this;
  }

  joinRoom(roomId, socket) {
    if (!this.rooms.has(roomId)) {
      this.rooms.set(roomId, new Set());
    }

    const roomSockets = this.rooms.get(roomId);

    // Prevent duplicate joins
    if (roomSockets.has(socket)) {
      return;
    }

    roomSockets.add(socket);
    this.sockets.set(socket, roomId);

    console.log(
      `User joined room ${roomId}. Total connections: ${roomSockets.size}`
    );
  }

  leaveRoom(socket) {
    const roomId = this.sockets.get(socket);

    if (!roomId) return;

    const roomSockets = this.rooms.get(roomId);

    if (!roomSockets) return;

    roomSockets.delete(socket);
    this.sockets.delete(socket);

    if (roomSockets.size === 0) {
      this.rooms.delete(roomId);
      console.log(`Room ${roomId} deleted`);
    } else {
      console.log(
        `User left room ${roomId}. Total connections: ${roomSockets.size}`
      );
    }
  }

  getRoomSockets(roomId) {
    return this.rooms.get(roomId);
  }

  getSocketRoomId(socket) {
    return this.sockets.get(socket);
  }

  isSocketInRoom(socket) {
    return this.sockets.has(socket);
  }

  broadcast(roomId, senderSocket, data) {
    const roomSockets = this.rooms.get(roomId);

    if (!roomSockets) {
      console.log(`Room ${roomId} not found`);
      return;
    }

    const message = JSON.stringify(data);

    for (const socket of roomSockets) {
      if (
        socket.readyState === socket.OPEN &&
        socket !== senderSocket
      ) {
        socket.send(message);
      }
    }
  }
}

export default new RoomManager();