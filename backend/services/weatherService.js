const axios = require("axios");

const getWeather = async (city) => {
  try {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: process.env.OPENWEATHER_API_KEY,
          units: "metric",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      "Weather API Error:",
      error.response?.data || error.message
    );

    throw new Error("Unable to fetch weather");
  }
};

module.exports = {
  getWeather,
};