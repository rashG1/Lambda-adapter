import {createClient} from "redis";
const redisHost = process.env.REDIS_HOST || "redis.internal.local"; 
const redisPort = process.env.REDIS_PORT || 6379;    

export const redisClient = createClient({
    url: `redis://${redisHost}:${redisPort}`
});

redisClient.connect()
    .then(() => console.log("Connected to Redis"))
    .catch((err) => console.error("Redis connection error:", err));

