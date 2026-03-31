// src/services/redisService.js
const { createClient } = require('redis');

let client;

async function connectRedis() {
    try {
        client = createClient({
            url: process.env.REDIS_URL
        });
        await client.connect();
        console.log("Redis Connected");
    } catch (err) {
        console.error("Redis Connection Failed:", err.message);
    }
}

module.exports = { connectRedis };