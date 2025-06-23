const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const apiRoutes = require("./routes/api");
const runCron = require("./cron/enqueueJobs"); // ✅ Cron job importer

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB Connection
connectDB();

// API Routes
app.use("/api", apiRoutes);

// Cron Job Runner - Runs immediately and every hour
setInterval(runCron, 60 * 60 * 1000); // every hour
runCron(); // Run once on server startup

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
