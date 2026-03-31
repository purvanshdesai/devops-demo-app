const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// Intentional bug toggle
const FAIL = process.env.FAIL_APP === "true";

app.get('/', (req, res) => {
    if (FAIL) {
        throw new Error("Intentional failure triggered!");
    }
    res.send("App is running successfully 🚀");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});