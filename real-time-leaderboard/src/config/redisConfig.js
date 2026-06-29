import { createClient } from "redis";

const redis = createClient({
  url: process.env.REDIS_URL,
});

export async function connectRedisServer() {
  try {
    await redis.connect();
    console.log("Redis connected successfully");
  } catch (err) {
    console.error("Redis connection error:", err.message);
  }
}

export default redis;