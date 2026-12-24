
const express = require("express");
const router = express.Router();

const {
  sendRequest,
  getReceivedRequests,
  getSentRequests,
  updateRequestStatus,
} = require("../controllers/collaborationController");

const { protect, authorize } = require("../middleware/authMiddleware");

// Send collaboration request
router.post("/", protect, authorize("ngo"), sendRequest);

// Get requests received by my NGO
router.get("/received", protect, authorize("ngo"), getReceivedRequests);

// Get requests sent by my NGO
router.get("/sent", protect, authorize("ngo"), getSentRequests);

// Accept or reject a collaboration request
router.patch("/:id/status", protect, authorize("ngo"), updateRequestStatus);

module.exports = router;
