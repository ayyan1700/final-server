const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");
const User = require("../models/User");

// Register New Patient
exports.registerPatient = async (req, res, next) => {
  try {
    const { name, email, password, age, gender, phone, address } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const user = await User.create({ name, email, password, role: "PATIENT" });
    const patient = await Patient.create({ user: user._id, age, gender, phone, address });

    res.status(201).json({ user, patient });
  } catch (error) {
    next(error);
  }
};

// Book Appointment
exports.bookAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json(appointment);
  } catch (error) {
    next(error);
  }
};

// Update Patient Info
exports.updatePatient = async (req, res, next) => {
  try {
    const { patientId } = req.params;
    const patient = await Patient.findByIdAndUpdate(patientId, req.body, { new: true });
    res.json(patient);
  } catch (error) {
    next(error);
  }
};

// Daily Schedule
exports.getDailySchedule = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const appointments = await Appointment.find({
      appointmentDate: { $gte: today, $lt: tomorrow },
    }).populate("patient doctor", "name");
    res.json(appointments);
  } catch (error) {
    next(error);
  }
};