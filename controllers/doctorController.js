const Appointment = require("../models/Appointment");
const Patient = require("../models/Patient");
const Diagnosis = require("../models/Diagnosis");
const Prescription = require("../models/Prescription");

// View Appointments
exports.getAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ doctor: req.user._id })
      .populate("patient")
      .sort({ appointmentDate: 1 });
    res.json(appointments);
  } catch (error) {
    next(error);
  }
};

// Access Patient History
exports.getPatientHistory = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const diagnoses = await Diagnosis.find({ patient: patientId }).populate("doctor", "name email");
    const prescriptions = await Prescription.find({ patient: patientId }).populate("doctor", "name email");
    res.json({ diagnoses, prescriptions });
  } catch (error) {
    next(error);
  }
};

// Add Diagnosis
exports.addDiagnosis = async (req, res, next) => {
  try {
    const diagnosis = await Diagnosis.create({
      ...req.body,
      doctor: req.user._id,
    });
    res.status(201).json(diagnosis);
  } catch (error) {
    next(error);
  }
};

// Write Prescription
exports.addPrescription = async (req, res, next) => {
  try {
    const prescription = await Prescription.create({
      ...req.body,
      doctor: req.user._id,
    });
    res.status(201).json(prescription);
  } catch (error) {
    next(error);
  }
};