import Redis from "ioredis";
const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

export const redis = new Redis(REDIS_URL);
export const redisPub = new Redis(REDIS_URL);
export const redisSub = new Redis(REDIS_URL);

redis.on("connect", () => console.log("🟢 Redis Client Connected"));

redis.on("error", (err: Error) => {
  console.error("🔴 Redis Error: ", err);
});
