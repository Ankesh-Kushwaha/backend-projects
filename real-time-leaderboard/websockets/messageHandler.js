import RoomManager from "./RoomManager.js";
import { findRoom } from "../src/controllers/RoomController.js";
import leaderboard from "../src/controllers/leaderboard.js";


export default async function messageHandler(socket, message) {
    const data = JSON.parse(message.toString());

    switch (data.type) {
        case "JOIN_ROOM": {
            const room = await findRoom(data.roomId);
            const username = data.username;

           if (!room) {
                s ocket.send(JSON.stringify({
                     type: "ERROR",
                   message: "Room not found"
                }));
                return;
            }
            
            if (RoomManager.sockets.get(socket)) {
                socket.send(JSON.stringify({
                    type: "SUCCESS",
                    message: "user already joined"
                }))
                return;
            }
        
            RoomManager.joinRoom(data.roomId, socket);
            socket.username = username;
            await leaderboard.addPlayer(data.roomId, username);
            const leaderboardinstance = await leaderboard.getLeaderboard(data.roomId, 10);

            socket.send(JSON.stringify({
                type: "SUCCESS",
                message: "Joined room successfully",
                leaderboardinstance
            }));
            break;
        };
            
        case "ADD_SCORE": {
            console.log("add score event reached");
            const roomId = data.roomId;
            const points = data.points;
            const username = data.username;
            
            //increase the user's score;
            await leaderboard.increaseScore(roomId, username, points);
            const leaderboardInstance = await leaderboard.getLeaderboard(roomId, 10);
            //broadcast the message after updation to the each connected socket;
            RoomManager.broadcast(roomId, {
                type: "UPDATED_LEADERBOARD",
                leaderboard: leaderboardInstance
            });

            break;
        };
            
        case "GET_USER_RANK": {
            const roomId = data.roomId;
            const username = data.username;

            const res = await leaderboard.getRank(roomId, username);
            socket.send(JSON.stringify({
                type: "SUCCESS",
                res,
            }));

            break;
        };
            
        case "REMOVE_PLAYER": {
            const roomId = data.roomId;
            const username = data.username;

            const res = await leaderboard.removePlayer(roomId, username);
            socket.send(JSON.stringify({
                type: "SUCCESS",
                message: "user removed",
                res
            }));

            break;

        };
        
        case "GET_CURRENT_LEADERBOARD": {
            const roomId = data.roomId;
            const limit = data.limit;

            const leaderboardInstance = await leaderboard.getLeaderboard(roomId, limit);

            socket.send(JSON.stringify({
                leaderboardInstance
            }));
            break;
        };
            
        default: {
            socket.send(JSON.stringify({
                type: "ERROR",
                message: "unknown event"
            }));
        };    
    };
};