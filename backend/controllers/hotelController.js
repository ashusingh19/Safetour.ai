const hotelService = require("../services/hotelService");


// ======================================================
// SEARCH HOTELS
// ======================================================

const searchHotels = async (req, res) => {

  try {

    const {
      location,
      checkIn,
      checkOut,
      adults = 2,
      children = 0,
      platforms = "booking,google",
      limit = 10,
    } = req.query;


    // ------------------------------
    // Validation
    // ------------------------------

    if (!location) {
      return res.status(400).json({
        success: false,
        message: "location is required",
      });
    }


    if (!checkIn || !checkOut) {
      return res.status(400).json({
        success: false,
        message:
          "checkIn and checkOut dates are required",
      });
    }


    // ------------------------------
    // API CALL
    // ------------------------------

    const result =
      await hotelService.searchHotels({
        location,
        checkIn,
        checkOut,
        adults,
        children,
        platforms,
        limit,
      });


    // ------------------------------
    // Return SafeOpsX response
    // ------------------------------

    return res.status(200).json({

      success: true,

      data: result.data || [],

      meta: result.meta || null,

    });

  } catch (error) {

    console.error(
      "❌ HOTEL SEARCH ERROR:"
    );

    console.error(
      error.response?.data ||
      error.message
    );


    return res.status(
      error.response?.status || 500
    ).json({

      success: false,

      message: "Failed to search hotels",

      error:
        error.response?.data ||
        error.message,

    });
  }
};


// ======================================================
// HOTEL DETAILS
// ======================================================

const getHotelDetails = async (req, res) => {

  try {

    const {
      platform,
      id,
    } = req.params;


    const {
      country = "pt",
      checkIn,
      checkOut,
      adults = 2,
    } = req.query;


    if (!platform || !id) {

      return res.status(400).json({

        success: false,

        message:
          "platform and hotel id are required",

      });
    }


    const result =
      await hotelService.getHotelDetails({

        platform,
        id,

        country,

        checkIn,
        checkOut,

        adults,

      });


    // StayingAPI may return 202
    // for an asynchronous live scrape.

    if (result?.data?.jobId) {

      return res.status(202).json({

        success: true,

        processing: true,

        jobId: result.data.jobId,

      });

    }


    return res.status(200).json({

      success: true,

      data: result.data || null,

      meta: result.meta || null,

    });

  } catch (error) {

    console.error(
      "❌ HOTEL DETAILS ERROR:"
    );

    console.error(
      error.response?.data ||
      error.message
    );


    return res.status(
      error.response?.status || 500
    ).json({

      success: false,

      message:
        "Failed to get hotel details",

      error:
        error.response?.data ||
        error.message,

    });
  }
};


// ======================================================
// AVAILABILITY
// ======================================================

const checkAvailability = async (req, res) => {

  try {

    const {
      platform,
      listingId,
      startDate,
      endDate,
    } = req.query;


    if (!platform) {

      return res.status(400).json({

        success: false,

        message: "platform is required",

      });
    }


    if (!listingId) {

      return res.status(400).json({

        success: false,

        message: "listingId is required",

      });
    }


    if (!startDate || !endDate) {

      return res.status(400).json({

        success: false,

        message:
          "startDate and endDate are required",

      });
    }


    const result =
      await hotelService.checkAvailability({

        platform,

        listingId,

        startDate,

        endDate,

      });


    return res.status(200).json({

      success: true,

      data: result.data || [],

      meta: result.meta || null,

    });

  } catch (error) {

    console.error(
      "❌ HOTEL AVAILABILITY ERROR:"
    );

    console.error(
      error.response?.data ||
      error.message
    );


    return res.status(
      error.response?.status || 500
    ).json({

      success: false,

      message:
        "Failed to check hotel availability",

      error:
        error.response?.data ||
        error.message,

    });
  }
};


// ======================================================
// JOB STATUS
// ======================================================

const getJobStatus = async (req, res) => {

  try {

    const {
      jobId,
    } = req.params;


    if (!jobId) {

      return res.status(400).json({

        success: false,

        message: "jobId is required",

      });

    }


    const result =
      await hotelService.getJobStatus(jobId);


    return res.status(200).json({

      success: true,

      data: result.data || null,

      meta: result.meta || null,

    });

  } catch (error) {

    console.error(
      "❌ JOB STATUS ERROR:"
    );

    console.error(
      error.response?.data ||
      error.message
    );


    return res.status(
      error.response?.status || 500
    ).json({

      success: false,

      message:
        "Failed to get job status",

      error:
        error.response?.data ||
        error.message,

    });
  }
};


module.exports = {
  searchHotels,
  getHotelDetails,
  checkAvailability,
  getJobStatus,
};