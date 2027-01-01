const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  planTripWithAI,
  createTrip,
  getMyTrips,
  getTripById,
  updateTrip,
} = require("../controllers/tripController");

router.use(auth);

router.post("/plan-ai", planTripWithAI);
router.post("/", createTrip);
router.get("/", getMyTrips);
router.get("/:id", getTripById);
router.put("/:id", updateTrip);

module.exports = router;
