require('dotenv').config(); // Load env vars first
const connectDB = require('./config/db');
const runCron = require('./cron/enqueueJobs');

(async () => {
  try {
    await connectDB();
    console.log("✅ MongoDB connected");

    // No need to connect redis manually, jobQueue handles it
    console.log("🔄 Cron started");
    await runCron();
    console.log("✅ Cron completed");
  } catch (err) {
    console.error("❌ Manual import failed:", err);
  }
})();
