const express = require("express");

const {
  createJourney,
} = require("../controllers/journeyController");

const router = express.Router();

router.post("/plan", createJourney);

module.exports = router;