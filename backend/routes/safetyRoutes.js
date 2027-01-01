const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  triggerSOS,
  reportHighRiskArea,
  getMyAlerts,
  voiceAssistant,
} = require("../controllers/safetyController");

router.use(auth);

router.post("/sos", triggerSOS);
router.post("/report", reportHighRiskArea);
router.get("/alerts", getMyAlerts);
router.post("/assistant", voiceAssistant);

module.exports = router;
