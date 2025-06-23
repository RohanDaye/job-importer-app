const { Queue } = require('bullmq');

const jobQueue = new Queue('job-queue', {
  connection: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT),
    username: process.env.REDIS_USER,
    password: process.env.REDIS_PASSWORD,
  },
});

module.exports = jobQueue;
