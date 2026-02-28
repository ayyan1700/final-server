const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    age: Number,
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },
    phone: String,
    address: String,
    bloodGroup: String,
    emergencyContact: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);