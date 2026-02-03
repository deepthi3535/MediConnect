const express = require("express");
const Appointment = require("../models/Appointment");

const router = express.Router();

// Add appointment
router.post("/", async (req, res) => {
  const appointment = new Appointment(req.body);
  await appointment.save();
  res.json(appointment);
});

// Get appointments
router.get("/", async (req, res) => {
  const appointments = await Appointment.find();
  res.json(appointments);
});

module.exports = router;
