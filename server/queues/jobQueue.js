const { Queue } = require('bullmq');

const connection = {
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: Number(process.env.REDIS_PORT) || 6379,
};
if (process.env.REDIS_USER) connection.username = process.env.REDIS_USER;
if (process.env.REDIS_PASSWORD) connection.password = process.env.REDIS_PASSWORD;

const jobQueue = new Queue('job-queue', { connection });

module.exports = jobQueue;
