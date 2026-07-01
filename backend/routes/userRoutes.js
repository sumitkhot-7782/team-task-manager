const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const { getMembers } = require("../controllers/userController");

// Admin Only
router.get(
  "/members",
  protect,
  authorizeRoles("admin"),
  getMembers
);

module.exports = router;