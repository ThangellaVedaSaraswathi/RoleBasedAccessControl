const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getProfile,
  updateProfile,
} = require("../controllers/authController");

const verifyToken = require("../middleware/authMiddleware");

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Get Profile
router.get(
  "/profile",
  verifyToken,
  getProfile
);

// Update Profile
router.put(
  "/profile",
  verifyToken,
  updateProfile
);

module.exports = router;