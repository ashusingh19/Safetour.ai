const axios = require("axios");

const STAYING_API_URL =
  process.env.STAYING_API_URL || "https://api.stayingapi.com";

const STAYING_API_KEY = process.env.STAYING_API_KEY;

if (!STAYING_API_KEY) {
  console.warn("⚠️ STAYING_API_KEY is not configured");
}

const stayingClient = axios.create({
  baseURL: STAYING_API_URL,

  headers: {
    Authorization: `Bearer ${STAYING_API_KEY}`,
    Accept: "application/json",
  },

  timeout: 60000,
});


// ======================================================
// SEARCH HOTELS
// GET /v1/search
// ======================================================

const searchHotels = async ({
  location,
  checkIn,
  checkOut,
  adults = 2,
  children = 0,
  platforms = "booking,google",
  limit = 10,
}) => {

  const params = {
    location,
    checkIn,
    checkOut,
    adults: Number(adults),
    children: Number(children),
    platforms,
    limit: Number(limit),
  };

  console.log("🏨 StayingAPI Search:");
  console.log(params);

  const response = await stayingClient.get("/v1/search", {
    params,
  });

  return response.data;
};


// ======================================================
// GET FULL HOTEL DETAILS
// GET /v1/listing/{platform}/{id}
// ======================================================

const getHotelDetails = async ({
  platform,
  id,
  country = "pt",
  checkIn,
  checkOut,
  adults = 2,
}) => {

  const params = {
    country,
    adults: Number(adults),
  };

  if (checkIn) {
    params.checkIn = checkIn;
  }

  if (checkOut) {
    params.checkOut = checkOut;
  }

  console.log("🏨 StayingAPI Listing Details:");
  console.log({
    platform,
    id,
    params,
  });

  const response = await stayingClient.get(
    `/v1/listing/${encodeURIComponent(platform)}/${encodeURIComponent(id)}`,
    {
      params,
    }
  );

  return response.data;
};


// ======================================================
// CHECK AVAILABILITY
// GET /v1/availability
// ======================================================

const checkAvailability = async ({
  platform,
  listingId,
  startDate,
  endDate,
}) => {

  const params = {
    platform,
    listingId,
    startDate,
    endDate,
  };

  console.log("🏨 StayingAPI Availability:");
  console.log(params);

  const response = await stayingClient.get(
    "/v1/availability",
    {
      params,
    }
  );

  return response.data;
};


// ======================================================
// GET JOB STATUS
// GET /v1/jobs/{jobId}
// ======================================================

const getJobStatus = async (jobId) => {

  const response = await stayingClient.get(
    `/v1/jobs/${encodeURIComponent(jobId)}`
  );

  return response.data;
};


module.exports = {
  searchHotels,
  getHotelDetails,
  checkAvailability,
  getJobStatus,
};