const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  getAdminDashboard,
  getMemberDashboard,
} = require("../controllers/dashboardController");

// Admin Dashboard
router.get(
  "/admin",
  protect,
  authorizeRoles("admin"),
  getAdminDashboard
);

// Member Dashboard
router.get(
  "/member",
  protect,
  authorizeRoles("member"),
  getMemberDashboard
);

module.exports = router;