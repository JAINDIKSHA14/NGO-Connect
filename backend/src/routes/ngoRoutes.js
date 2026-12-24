const express = require("express");
const router = express.Router();

const {
  getAllNGOs,
  getNGOById,
  createNGO,
} = require("../controllers/ngoController");

const { protect, authorize } = require("../middleware/authMiddleware");

// Get all NGOs
router.get("/", getAllNGOs);

// Get NGO by ID
router.get("/:id", getNGOById);

// Create NGO profile (only NGO role)
router.post("/", protect, authorize("ngo"), createNGO);

module.exports = router;