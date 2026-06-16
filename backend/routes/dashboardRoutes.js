const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  adminDashboard,
  instructorDashboard,
  studentDashboard,
  dashboardStats,
} = require("../controllers/dashboardController");

router.get(
  "/admin",
  verifyToken,
  authorizeRoles(1),
  adminDashboard
);

router.get(
  "/instructor",
  verifyToken,
  authorizeRoles(1, 2),
  instructorDashboard
);

router.get(
  "/student",
  verifyToken,
  authorizeRoles(1, 2, 3),
  studentDashboard
);
router.get(
  "/stats",
  verifyToken,
  dashboardStats
);

module.exports = router;