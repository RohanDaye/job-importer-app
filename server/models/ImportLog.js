const mongoose = require("mongoose");

const ImportLogSchema = new mongoose.Schema({
  fileName: String,
  importDateTime: { type: Date, default: Date.now },
  totalFetched: Number,
  totalImported: Number,
  newJobs: Number,
  updatedJobs: Number,
  failedJobs: [
    {
      jobId: String,
      reason: String,
    },
  ],
});

module.exports = mongoose.model("ImportLog", ImportLogSchema);
