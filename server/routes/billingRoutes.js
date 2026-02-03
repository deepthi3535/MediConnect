const express = require("express");
const Billing = require("../models/Billing");

const router = express.Router();

// Add bill
router.post("/", async (req, res) => {
  const bill = new Billing(req.body);
  await bill.save();
  res.json(bill);
});

// Get bills
router.get("/", async (req, res) => {
  const bills = await Billing.find();
  res.json(bills);
});

module.exports = router;
