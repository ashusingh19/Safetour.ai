const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const emergencyContactSchema = new mongoose.Schema(
  {
    name: String,
    phone: String,
    relation: String,
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    avatar: { type: String, default: "" },
    authProvider: { type: String, enum: ["local", "google", "apple", "facebook"], default: "local" },
    emergencyContacts: [emergencyContactSchema],
    safeModeEnabled: { type: Boolean, default: true },
    lastKnownLocation: {
      lat: Number,
      lng: Number,
      updatedAt: Date,
    },
    preferences: {
      currency: { type: String, default: "USD" },
      travelStyle: { type: String, default: "balanced" }, // budget, balanced, luxury
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model("User", userSchema);
