require('dotenv').config();
const express = require('express');
const connectDB = require('./db/mongo');
const { connectRedis } = require('./services/redisService');

const app = express();

app.use(express.json());

// Connect services
connectDB();
connectRedis();

// Routes
app.use('/user', require('./routes/user'));

app.get('/', (req, res) => {
    res.send("DevOps Demo App Running 🚀");
});

// FAILURE SWITCH (for testing)
if (process.env.CRASH_APP === "true") {
    throw new Error("Intentional App Crash!");
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});