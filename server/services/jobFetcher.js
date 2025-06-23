const axios = require("axios");
const parseXML = require("../utils/xmlParser");

const fetchJobFeed = async (url) => {
  try {
    const response = await axios.get(url);
    const parsed = await parseXML(response.data);
    const jobs = parsed.rss.channel.item || [];
    return Array.isArray(jobs) ? jobs : [jobs];
  } catch (err) {
    console.error("❌ Fetch error:", err.message);
    return [];
  }
};

module.exports = fetchJobFeed;
