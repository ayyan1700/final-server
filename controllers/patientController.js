const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");
const Prescription = require("../models/Prescription");

// View Profile
exports.getProfile = async (req, res, next) => {
  try {
    const patient = await Patient.findOne({ user: req.user._id }).populate("user", "name email");
    res.json(patient);
  } catch (error) {
    next(error);
  }
};

// Appointment History
exports.getAppointments = async (req, res, next) => {
  try {
    const patient = await Patient.findOne({ user: req.user._id });
    const appointments = await Appointment.find({ patient: patient._id }).populate("doctor", "name email");
    res.json(appointments);
  } catch (error) {
    next(error);
  }
};

// View Prescriptions
exports.getPrescriptions = async (req, res, next) => {
  try {
    const patient = await Patient.findOne({ user: req.user._id });
    const prescriptions = await Prescription.find({ patient: patient._id }).populate("doctor", "name");
    res.json(prescriptions);
  } catch (error) {
    next(error);
  }
};