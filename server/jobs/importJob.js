const connectDB = require("../config/db");
const jobQueue = require("../queues/jobQueue");
const importJobs = require("../services/importService");

connectDB();

jobQueue.process(async (job) => {
  const { jobs, fileName } = job.data;
  console.log(`🛠️  Processing: ${fileName} | ${jobs.length} jobs`);
  await importJobs(jobs, fileName);
});
