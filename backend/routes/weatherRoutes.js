const express = require("express");
const router = express.Router();

const { getWeather } = require("../services/weatherService");

router.get("/", async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City is required",
      });
    }

    const weather = await getWeather(city);

    res.status(200).json({
      success: true,
      data: weather,
    });
  } catch (error) {
    console.error("Weather Route Error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch weather",
    });
  }
});

module.exports = router;