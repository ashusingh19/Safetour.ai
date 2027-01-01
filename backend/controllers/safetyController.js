const SafetyAlert = require("../models/SafetyAlert");
const User = require("../models/User");
const { assistantReply } = require("../services/aiService");

exports.triggerSOS = async (req, res) => {
  try {
    const { lat, lng, label } = req.body;
    const user = await User.findById(req.userId);

    const alert = await SafetyAlert.create({
      user: req.userId,
      type: "sos",
      message: "SOS triggered by user",
      location: { lat, lng, label },
    });

    // Emit real-time event to any connected dashboards / emergency contacts via socket.io
    const io = req.app.get("io");
    if (io) {
      io.emit("sos:triggered", {
        userId: req.userId,
        name: user?.name,
        emergencyContacts: user?.emergencyContacts,
        location: { lat, lng, label },
        alertId: alert._id,
      });
    }

    res.status(201).json({ alert, message: "SOS alert sent" });
  } catch (err) {
    res.status(500).json({ message: "Failed to trigger SOS", error: err.message });
  }
};

exports.reportHighRiskArea = async (req, res) => {
  const { lat, lng, label, message } = req.body;
  const alert = await SafetyAlert.create({
    user: req.userId,
    type: "high_risk_area",
    message: message || "High risk area detected nearby",
    location: { lat, lng, label },
  });
  res.status(201).json({ alert });
};

exports.getMyAlerts = async (req, res) => {
  const alerts = await SafetyAlert.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json({ alerts });
};

exports.voiceAssistant = async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) return res.status(400).json({ message: "message is required" });

    const reply = await assistantReply({ message, history });
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ message: "Assistant failed to respond", error: err.message });
  }
};
