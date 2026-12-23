const express = require("express");

const router = express.Router();

const {
  register,
  login,
} = require("../controllers/authController");

// User / NGO registration
router.post("/register", register);

// User / NGO login
router.post("/login", login);

module.exports = router;
