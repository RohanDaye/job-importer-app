const Job = require("../models/Job");
const ImportLog = require("../models/ImportLog");

const importJobs = async (jobs, fileName) => {
  let newCount = 0;
  let updateCount = 0;
  let failed = [];

  for (const job of jobs) {
    const jobId = job.guid || job.link || job.title;
    const filter = { jobId };
    const update = {
      jobId,
      title: job.title,
      company: job["dc:creator"] || "Unknown",
      location: job.location || "Remote",
      description: job.description,
      url: job.link,
      publishedAt: new Date(job.pubDate),
    };

    try {
      const result = await Job.findOneAndUpdate(filter, update, {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      });

      if (result.wasNew) newCount++;
      else updateCount++;
    } catch (err) {
      failed.push({ jobId, reason: err.message });
    }
  }

  const importLog = new ImportLog({
    fileName,
    importDateTime: new Date(),
    totalFetched: jobs.length,
    totalImported: newCount + updateCount,
    newJobs: newCount,
    updatedJobs: updateCount,
    failedJobs: failed,
  });

  await importLog.save();
};

module.exports = importJobs;
