const express = require("express");
const router = express.Router();
const { getAppointments, getPatientHistory, addDiagnosis, addPrescription } = require("../controllers/doctorController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// Only doctor access
router.use(protect, authorize("DOCTOR"));

// Appointments
router.get("/appointments", getAppointments);

// Patient History
router.get("/patients/:patientId/history", getPatientHistory);

// Add diagnosis
router.post("/diagnosis", addDiagnosis);

// Add prescription
router.post("/prescriptions", addPrescription);

module.exports = router;