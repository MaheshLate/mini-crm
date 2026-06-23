const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
  createOpportunity,
  getOpportunities,
} = require("../controllers/opportunityController");

const router = express.Router();

router.post("/", protect, createOpportunity);
router.get("/", protect, getOpportunities);

module.exports = router;