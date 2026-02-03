const express = require("express");
const Patient = require("../models/Patient");

const router = express.Router();

// Add patient
router.post("/", async (req, res) => {
  const patient = new Patient(req.body);
  await patient.save();
  res.json(patient);
});

// Get patients
router.get("/", async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
});
// Update patient
router.put("/:id", async (req, res) => {
  const updatedPatient = await Patient.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedPatient);
});

// Delete patient
router.delete("/:id", async (req, res) => {
  await Patient.findByIdAndDelete(req.params.id);
  res.json({ message: "Patient deleted successfully" });
});
// Update patient
router.put("/:id", async (req, res) => {
  const updatedPatient = await Patient.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedPatient);
});

module.exports = router;
