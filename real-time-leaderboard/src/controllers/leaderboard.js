import redis from '../config/redisConfig.js';

class LeaderBoard {

    getKey(roomId) {
        return `leaderboard:${roomId}`;
    }

    async addPlayer(roomId, username) {
        const key = this.getKey(roomId);

        const exists = await redis.zScore(key, username);

        if (exists === null) {
            await redis.zAdd(key, [
                {
                    score: 0,
                    value: username,
                },
            ]);
        }
    }

    async increaseScore(roomId, username, points) {
        const key = this.getKey(roomId);
      console.log("increase score function hit");
        return await redis.zIncrBy(key, points, username);
    }

    async getLeaderboard(roomId, limit = 10) {
        const key = this.getKey(roomId);

        return await redis.zRangeWithScores(
            key,
            0,
            limit - 1,
            { REV: true }
        );
    }

    async getRank(roomId, username) {
        const key = this.getKey(roomId);

        const rank = await redis.zRevRank(key, username);

        return rank === null ? null : rank + 1;
    }

    async removePlayer(roomId, username) {
        const key = this.getKey(roomId);

        return await redis.zRem(key, username);
    }
}

export default new LeaderBoard();