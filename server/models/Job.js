const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({
  raw: { type: Object, required: true },  // Store full job as JSON
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Job", JobSchema);
