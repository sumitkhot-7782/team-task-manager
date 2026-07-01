const Task = require("../models/Task");
const Project = require("../models/Project");
const User = require("../models/User");

// Admin Dashboard
const getAdminDashboard = async (req, res) => {
  try {
    const totalProjects = await Project.countDocuments();

    const totalTasks = await Task.countDocuments();

    const pendingTasks = await Task.countDocuments({
      status: "Pending",
    });

    const inProgressTasks = await Task.countDocuments({
      status: "In Progress",
    });

    const completedTasks = await Task.countDocuments({
      status: "Completed",
    });

    const overdueTasks = await Task.countDocuments({
      dueDate: { $lt: new Date() },
      status: { $ne: "Completed" },
    });

    const totalMembers = await User.countDocuments({
      role: "member",
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalProjects,
        totalTasks,
        pendingTasks,
        inProgressTasks,
        completedTasks,
        overdueTasks,
        totalMembers,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


const getMemberDashboard = async (req, res) => {

  try {

    const totalTasks = await Task.countDocuments({
      assignedTo: req.user._id,
    });

    const pendingTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "Pending",
    });

    const inProgressTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "In Progress",
    });

    const completedTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      status: "Completed",
    });

    const overdueTasks = await Task.countDocuments({
      assignedTo: req.user._id,
      dueDate: { $lt: new Date() },
      status: { $ne: "Completed" },
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalTasks,
        pendingTasks,
        inProgressTasks,
        completedTasks,
        overdueTasks,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  getAdminDashboard,
  getMemberDashboard,
};