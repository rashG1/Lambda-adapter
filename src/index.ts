import dotenv from "dotenv";
import app from "./app";
import { redisClient } from "./config/redis";
import { connectDatabase } from "./config/db";

dotenv.config();

redisClient.on("connect", () => console.log("Redis Connected"));
redisClient.on("error", (err) => console.error("Redis Error:", err));

connectDatabase();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running ${PORT}`));
