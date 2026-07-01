const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Accessible by Admin and Member
router.get("/profile", protect, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

// Admin Only
router.get(
  "/admin",
  protect,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin!",
    });
  }
);

// Member Only
router.get(
  "/member",
  protect,
  authorizeRoles("member"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Member!",
    });
  }
);

module.exports = router;