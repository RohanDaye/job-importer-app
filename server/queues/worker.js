const { Worker } = require('bullmq');
const mongoose = require('mongoose');
const Job = require('../models/Job');
const ImportLog = require('../models/ImportLog');
const connectDB = require('../config/db');

connectDB(); // MongoDB connection

const worker = new Worker(
  'job-queue',
  async job => {
    const { jobs, fileName } = job.data;

    let newCount = 0;
    let updatedCount = 0;
    let failedCount = 0;
    const failedJobs = [];

    for (const jobData of jobs) {
      try {
        // Check if job with same link already exists
        const existing = await Job.findOne({ link: jobData.link });

        if (existing) {
          await Job.updateOne({ link: jobData.link }, jobData);
          updatedCount++;
        } else {
          await Job.create({
            ...jobData,
            raw: jobData, // <- include original as raw
          });
          newCount++;
        }
      } catch (err) {
        failedCount++;
        failedJobs.push({
          job: jobData.title || 'Unknown',
          reason: err.message,
        });
        console.error("⚠️ Job failed to insert:", err.message);
      }
    }

    // Save import log
    await ImportLog.create({
      fileName,
      importDateTime: new Date(),
      totalFetched: jobs.length,
      newJobs: newCount,
      updatedJobs: updatedCount,
      failedJobs,
    });

    console.log(
      `✅ Job processed: ${fileName} | Total: ${jobs.length} | New: ${newCount} | Updated: ${updatedCount} | Failed: ${failedCount}`
    );
  },
  {
    connection: {
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
      username: process.env.REDIS_USER,
      password: process.env.REDIS_PASSWORD,
    },
        lockDuration: 600000, // 10 minutes lock duration (default is 30s)

  }
);

worker.on('failed', (job, err) => {
  console.error(`❌ Job failed [${job.id}]:`, err.message);
});

console.log('👷 Worker listening for import-job tasks...');
