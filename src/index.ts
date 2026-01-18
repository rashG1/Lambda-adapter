import dotenv from "dotenv";
import app from "./app";
import { connectDatabase } from "./config/db";
import { redisClient } from "./config/redis";

dotenv.config();
process.on('SIGTERM', async () => {
    console.info('[express] SIGTERM received');

    console.info('[express] cleaning up');
  
    await new Promise(resolve => setTimeout(resolve, 100));

    console.info('[express] exiting');
    process.exit(0)
});


redisClient.on("connect", () => console.log("Redis Connected"));
redisClient.on("error", (err) => console.error("Redis Error:", err));


connectDatabase().catch(err => console.error("Database connection failed:", err));


app.get('/health', (req, res) => {
    res.send('I am healthy');
});
const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`)
})