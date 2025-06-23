const fetchJobFeed = require("../services/jobFetcher");
const jobQueue = require("../queues/jobQueue");

const feedURLs = [
  "https://jobicy.com/?feed=job_feed",
  "https://jobicy.com/?feed=job_feed&job_categories=smm&job_types=full-time",
  "https://jobicy.com/?feed=job_feed&job_categories=seller&job_types=full-time&search_region=france",
  "https://jobicy.com/?feed=job_feed&job_categories=design-multimedia",
  "https://jobicy.com/?feed=job_feed&job_categories=data-science",
  "https://jobicy.com/?feed=job_feed&job_categories=copywriting",
 "https://jobicy.com/?feed=job_feed&job_categories=business",
 "https://jobicy.com/?feed=job_feed&job_categories=management",
 "https://www.higheredjobs.com/rss/articleFeed.cfm"
];

const run = async () => {
  for (let url of feedURLs) {
    const fileName = `imported-${Date.now()}`;

    try {
      const jobs = await fetchJobFeed(url);

      if (!Array.isArray(jobs) || jobs.length === 0) {
        console.warn(`⚠️ No jobs fetched from ${url}`);
        continue;
      }

      // Sanitize job data to avoid Redis serialization issues
      const sanitizedJobs = jobs.map(job => JSON.parse(JSON.stringify(job)));

      // ✅ Correct BullMQ syntax: name + payload
      await jobQueue.add("import-job", { jobs: sanitizedJobs, fileName });

      console.log(`📥 Enqueued ${sanitizedJobs.length} jobs from ${url}`);
    } catch (err) {
      console.error(`❌ Failed to fetch or enqueue from ${url}: ${err.message}`);
    }
  }

  console.log("✅ Cron completed");
};

module.exports = run;
