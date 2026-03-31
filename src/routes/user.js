// src/routes/user.js
const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {

    // Simulated failure
    if (process.env.FAIL_USER_API === "true") {
        throw new Error("User API failed!");
    }

    res.json({
        users: ["Alice", "Bob"]
    });
});

module.exports = router;