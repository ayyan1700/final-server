const Appointment = require("../models/Appointment");
const User = require("../models/User");
const Diagnosis = require("../models/Diagnosis");
const Prescription = require("../models/Prescription");

// Example: Admin analytics
exports.getAdminAnalytics = async (req, res, next) => {
  try {
    const totalDoctors = await User.countDocuments({ role: "DOCTOR" });
    const totalPatients = await User.countDocuments({ role: "PATIENT" });
    const totalAppointments = await Appointment.countDocuments();
    const totalPrescriptions = await Prescription.countDocuments();

    res.json({ totalDoctors, totalPatients, totalAppointments, totalPrescriptions });
  } catch (error) {
    next(error);
  }
};

// Doctor personal analytics
exports.getDoctorAnalytics = async (req, res, next) => {
  try {
    const doctorId = req.user._id;
    const totalAppointments = await Appointment.countDocuments({ doctor: doctorId });
    const totalDiagnoses = await Diagnosis.countDocuments({ doctor: doctorId });
    const totalPrescriptions = await Prescription.countDocuments({ doctor: doctorId });

    res.json({ totalAppointments, totalDiagnoses, totalPrescriptions });
  } catch (error) {
    next(error);
  }
};