const Appointment = require("../models/Appointment");
const Prescription = require("../models/Prescription");
const Diagnosis = require("../models/Diagnosis");
const User = require("../models/User");

// Admin analytics summary
const getAdminDashboardStats = async () => {
  const totalDoctors = await User.countDocuments({ role: "DOCTOR" });
  const totalPatients = await User.countDocuments({ role: "PATIENT" });
  const totalAppointments = await Appointment.countDocuments();
  const totalPrescriptions = await Prescription.countDocuments();
  const totalDiagnoses = await Diagnosis.countDocuments();

  return { totalDoctors, totalPatients, totalAppointments, totalPrescriptions, totalDiagnoses };
};

// Doctor personal stats
const getDoctorStats = async (doctorId) => {
  const totalAppointments = await Appointment.countDocuments({ doctor: doctorId });
  const totalDiagnoses = await Diagnosis.countDocuments({ doctor: doctorId });
  const totalPrescriptions = await Prescription.countDocuments({ doctor: doctorId });

  return { totalAppointments, totalDiagnoses, totalPrescriptions };
};

module.exports = { getAdminDashboardStats, getDoctorStats };