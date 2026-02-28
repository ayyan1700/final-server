const express = require("express");
const router = express.Router();
const { getAllUsers, updateUserStatus, getAllSubscriptions, createSubscription, getSystemLogs } = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// Only admin access
router.use(protect, authorize("ADMIN"));

// Users management
router.get("/users", getAllUsers);
router.put("/users/status", updateUserStatus);

// Subscription plans
router.get("/subscriptions", getAllSubscriptions);
router.post("/subscriptions", createSubscription);

// System logs
router.get("/system-logs", getSystemLogs);

module.exports = router;