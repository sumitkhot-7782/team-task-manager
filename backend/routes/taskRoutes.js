const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createTask,
  getTasks,
  getTasksByProject,
  getMyTasks,
  updateTask,
  deleteTask,
  updateTaskStatus,
} = require("../controllers/taskController");

/*
========================================
        ADMIN ROUTES
========================================
*/

// Create a new task
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createTask
);

// Update any task
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  updateTask
);

// Delete any task
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteTask
);

/*
========================================
        COMMON ROUTES
========================================
*/

// Get all tasks
router.get(
  "/",
  protect,
  getTasks
);

// Get tasks by project
router.get(
  "/project/:projectId",
  protect,
  getTasksByProject
);

// Get logged-in user's tasks
router.get(
  "/my",
  protect,
  getMyTasks
);

/*
========================================
        MEMBER ROUTES
========================================
*/

// Update status of assigned task
router.patch(
  "/status/:id",
  protect,
  authorizeRoles("member"),
  updateTaskStatus
);

module.exports = router;