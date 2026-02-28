const express = require("express");
const router = express.Router();
const { getProfile, getAppointments, getPrescriptions } = require("../controllers/patientController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// Only patient access
router.use(protect, authorize("PATIENT"));

// Profile
router.get("/profile", getProfile);

// Appointments
router.get("/appointments", getAppointments);

// Prescriptions
router.get("/prescriptions", getPrescriptions);

module.exports = router;