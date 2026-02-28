const express = require("express");
const router = express.Router();
const { registerPatient, bookAppointment, updatePatient, getDailySchedule } = require("../controllers/receptionController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// Only reception access
router.use(protect, authorize("RECEPTION"));

// Patient registration
router.post("/patients", registerPatient);

// Book appointment
router.post("/appointments", bookAppointment);

// Update patient
router.put("/patients/:patientId", updatePatient);

// Daily schedule
router.get("/schedule", getDailySchedule);

module.exports = router;