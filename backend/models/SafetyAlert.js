const mongoose = require("mongoose");

const safetyAlertSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: ["sos", "high_risk_area", "check_in", "info"], default: "info" },
    message: String,
    location: {
      lat: Number,
      lng: Number,
      label: String,
    },
    resolved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SafetyAlert", safetyAlertSchema);
