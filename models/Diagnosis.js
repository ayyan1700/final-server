const mongoose = require("mongoose");

const diagnosisSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    appointment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
    },
    symptoms: String,
    diagnosisDetails: String,
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Diagnosis", diagnosisSchema);