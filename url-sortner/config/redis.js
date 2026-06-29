import redis, { createClient } from 'redis';

console.log(process.env.REDIS_URL);
const redisClient = createClient({
  url:"redis://localhost:6379"
});

redisClient.on("error", (err) => {
  console.error("Redis Error:", err);
});

redisClient.connect();
export default redisClient;