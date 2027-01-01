const mongoose = require("mongoose");

const itineraryItemSchema = new mongoose.Schema(
  {
    day: Number,
    title: String,
    description: String,
    estimatedCost: Number,
    location: String,
  },
  { _id: false }
);

const tripSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    destination: { type: String, required: true },
    coverImage: { type: String, default: "" },
    startDate: Date,
    endDate: Date,
    days: { type: Number, default: 1 },
    budgetTotal: { type: Number, default: 0 },
    budgetSpent: { type: Number, default: 0 },
    status: { type: String, enum: ["planning", "active", "completed", "cancelled"], default: "planning" },
    safeModeOn: { type: Boolean, default: true },
    itinerary: [itineraryItemSchema],
    aiGenerated: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trip", tripSchema);
