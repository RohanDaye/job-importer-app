require('dotenv').config();
const { Worker } = require('bullmq');
const Job = require('../models/Job');
const ImportLog = require('../models/ImportLog');
const connectDB = require('../config/db');

connectDB(); // MongoDB connection

const connection = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT) || 6379,
};
if (process.env.REDIS_USER) connection.username = process.env.REDIS_USER;
if (process.env.REDIS_PASSWORD) connection.password = process.env.REDIS_PASSWORD;

const worker = new Worker(
  'job-queue',
  async job => {
    const { jobs, fileName } = job.data;

    let newCount = 0;
    let updatedCount = 0;
    let failedCount = 0;
    const failedJobs = [];

    for (const jobData of jobs) {
      const link = typeof jobData.link === 'string' ? jobData.link : jobData.guid?._ || jobData.guid;
      try {
        if (!link) {
          throw new Error('Missing job link/guid');
        }

        const existing = await Job.findOne({ link });

        if (existing) {
          await Job.updateOne(
            { link },
            { $set: { link, title: jobData.title, raw: jobData, updatedAt: new Date() } }
          );
          updatedCount++;
        } else {
          await Job.create({
            link,
            title: jobData.title,
            raw: jobData, // <- include original as raw
          });
          newCount++;
        }
      } catch (err) {
        failedCount++;
        failedJobs.push({
          jobId: link || jobData.title || 'Unknown',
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
      totalImported: newCount + updatedCount,
      newJobs: newCount,
      updatedJobs: updatedCount,
      failedJobs,
    });

    console.log(
      `✅ Job processed: ${fileName} | Total: ${jobs.length} | New: ${newCount} | Updated: ${updatedCount} | Failed: ${failedCount}`
    );
  },
  {
    connection,
    lockDuration: 600000, // 10 minutes lock duration (default is 30s)
  }
);

worker.on('failed', (job, err) => {
  console.error(`❌ Job failed [${job.id}]:`, err.message);
});

console.log('👷 Worker listening for import-job tasks...');
