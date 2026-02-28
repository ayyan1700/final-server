// Common constants used across backend

module.exports = {
  APPOINTMENT_STATUS: {
    SCHEDULED: "Scheduled",
    COMPLETED: "Completed",
    CANCELLED: "Cancelled",
  },
  GENDERS: ["Male", "Female", "Other"],
  DEFAULT_PASSWORD: "123456", // Can be used for new patients
  JWT_EXPIRES: "7d",
};