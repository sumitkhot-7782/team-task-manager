const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require("../controllers/projectController");

// Create Project (Admin)
router.post("/", protect, authorizeRoles("admin"), createProject);

// Get All Projects
router.get("/", protect, getProjects);

// Get Single Project
router.get("/:id", protect, getProjectById);

// Update Project (Admin)
router.put("/:id", protect, authorizeRoles("admin"), updateProject);

// Delete Project (Admin)
router.delete("/:id", protect, authorizeRoles("admin"), deleteProject);

module.exports = router;