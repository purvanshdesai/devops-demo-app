require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const redis = require('redis');

const app = express();
app.use(express.json());

// Mongo
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Mongo Connected"))
    .catch(err => console.error("Mongo Error:", err.message));

// Redis
const redisClient = redis.createClient({ url: process.env.REDIS_URL });
redisClient.connect().catch(console.error);

// Routes
app.get('/api/users', async (req, res) => {
    if (process.env.FAIL_API === "true") {
        throw new Error("API Failure triggered");
    }

    res.json([
        { id: 1, name: "User1" },
        { id: 2, name: "User2" }
    ]);
});

app.get('/api/cache', async (req, res) => {
    await redisClient.set("test", "hello");
    const val = await redisClient.get("test");
    res.send(val);
});

app.get('/', (req, res) => {
    res.send("Backend Running 🚀");
});

const PORT = 5000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend running on ${PORT}`);
});