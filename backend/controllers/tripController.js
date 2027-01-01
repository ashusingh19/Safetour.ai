const Trip = require("../models/Trip");
const { generateItinerary } = require("../services/aiService");

exports.planTripWithAI = async (req, res) => {
  try {
    const { destination, days, budgetTotal, travelStyle, interests } = req.body;
    if (!destination || !days) {
      return res.status(400).json({ message: "destination and days are required" });
    }

    const aiResult = await generateItinerary({ destination, days, budgetTotal, travelStyle, interests });

    const trip = await Trip.create({
      user: req.userId,
      destination,
      days,
      budgetTotal: budgetTotal || 0,
      itinerary: aiResult.days,
      aiGenerated: true,
    });

    res.status(201).json({ trip });
  } catch (err) {
    res.status(500).json({ message: "AI trip planning failed", error: err.message });
  }
};

exports.createTrip = async (req, res) => {
  try {
    const trip = await Trip.create({ ...req.body, user: req.userId });
    res.status(201).json({ trip });
  } catch (err) {
    res.status(500).json({ message: "Failed to create trip", error: err.message });
  }
};

exports.getMyTrips = async (req, res) => {
  const trips = await Trip.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json({ trips });
};

exports.getTripById = async (req, res) => {
  const trip = await Trip.findOne({ _id: req.params.id, user: req.userId });
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  res.json({ trip });
};

exports.updateTrip = async (req, res) => {
  const trip = await Trip.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    req.body,
    { new: true }
  );
  if (!trip) return res.status(404).json({ message: "Trip not found" });
  res.json({ trip });
};
