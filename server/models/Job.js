const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema({
  link: { type: String, unique: true, sparse: true },
  title: { type: String },
  raw: { type: Object, required: true },  // Store full job as JSON
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Job", JobSchema);
