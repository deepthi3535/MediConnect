const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Hospital Management Backend Running");
});

// Start server
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));
const patientRoutes = require("./routes/patientRoutes");
app.use("/api/patients", patientRoutes);
const appointmentRoutes = require("./routes/appointmentRoutes");
app.use("/api/appointments", appointmentRoutes);
const billingRoutes = require("./routes/billingRoutes");

app.use("/api/billing", billingRoutes);
const medicalRecordRoutes = require("./routes/medicalRecordRoutes");

app.use("/api/medical-records", medicalRecordRoutes);
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
const doctorRoutes = require("./routes/doctorRoutes");
app.use("/api/doctors", doctorRoutes);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
