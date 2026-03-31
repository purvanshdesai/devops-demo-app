require('dotenv').config();
const redis = require('redis');

const client = redis.createClient({ url: process.env.REDIS_URL });

async function startWorker() {
    await client.connect();
    console.log("Worker connected to Redis");

    while (true) {
        try {
            const job = await client.lPop("job_queue");

            if (job) {
                console.log("Processing job:", job);

                if (process.env.FAIL_WORKER === "true") {
                    throw new Error("Worker failed processing job");
                }
            }

            await new Promise(r => setTimeout(r, 2000));
        } catch (err) {
            console.error("Worker Error:", err.message);
        }
    }
}

startWorker();