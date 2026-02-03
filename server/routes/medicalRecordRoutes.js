const express = require("express");
const MedicalRecord = require("../models/MedicalRecord");

const router = express.Router();

// ➕ Add medical record
router.post("/", async (req, res) => {
  const record = new MedicalRecord(req.body);
  await record.save();
  res.json(record);
});

// 📥 Get all medical records
router.get("/", async (req, res) => {
  const records = await MedicalRecord.find();
  res.json(records);
});

// ❌ Delete medical record
router.delete("/:id", async (req, res) => {
  await MedicalRecord.findByIdAndDelete(req.params.id);
  res.json({ message: "Medical record deleted" });
});

// ✏️ Update medical record
router.put("/:id", async (req, res) => {
  const updated = await MedicalRecord.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

module.exports = router;
