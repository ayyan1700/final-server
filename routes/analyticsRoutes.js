const express = require("express");
const router = express.Router();
const { getAdminAnalytics, getDoctorAnalytics } = require("../controllers/analyticsController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// Admin analytics
router.get("/admin", protect, authorize("ADMIN"), getAdminAnalytics);

// Doctor analytics
router.get("/doctor", protect, authorize("DOCTOR"), getDoctorAnalytics);

module.exports = router;