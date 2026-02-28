const mongoose = require("mongoose");

const systemLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    action: {
      type: String,
      required: true,
    },
    ipAddress: String,
    device: String,
    metadata: Object,
  },
  { timestamps: true }
);

module.exports = mongoose.model("SystemLog", systemLogSchema);