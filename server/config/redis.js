// server/config/redis.js
const { createClient } = require('redis');

let client;

const connectRedis = async () => {
  if (!client) {
    client = createClient({
      url: process.env.REDIS_URL,
    });

    client.on('error', (err) => {
      console.error('❌ Redis error:', err);
    });

    client.on('connect', () => {
      console.log('✅ Redis connected');
    });

    await client.connect(); // Connect only once
  }

  return client;
};

module.exports = connectRedis;
