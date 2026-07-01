const User = require("../models/User");

// Get All Members
const getMembers = async (req, res) => {
  try {
    const members = await User.find(
      { role: "member" },
      "name email"
    );

    res.status(200).json({
      success: true,
      count: members.length,
      members,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getMembers,
};