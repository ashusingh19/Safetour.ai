const express = require("express");

const router = express.Router();

const {
  searchHotels,
  getHotelDetails,
  checkAvailability,
  getJobStatus,
} = require("../controllers/hotelController");


// ======================================================
// SEARCH
// ======================================================

router.get(
  "/search",
  searchHotels
);


// ======================================================
// HOTEL DETAILS + PHOTOS
// ======================================================

router.get(
  "/details/:platform/:id",
  getHotelDetails
);


// ======================================================
// AVAILABILITY
// ======================================================

router.get(
  "/availability",
  checkAvailability
);


// ======================================================
// ASYNC JOB STATUS
// ======================================================

router.get(
  "/jobs/:jobId",
  getJobStatus
);


module.exports = router;