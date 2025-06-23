const express = require("express");
const ImportLog = require("../models/ImportLog");

const router = express.Router();

router.get("/history", async (req, res) => {
  try {
    const logs = await ImportLog.find().sort({ importDateTime: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;
