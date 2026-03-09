const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const { registerUser, loginUser, getMe } = require("../controllers/authController");

console.log("protect:", protect);
console.log("getMe:", getMe);
console.log("adminOnly:", adminOnly);   // 👈 ADD THIS LINE


// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);


// User dashboard
router.get("/dashboard", protect, (req, res) => {
  res.json({
    message: "Welcome to the dashboard",
    user: req.user
  });
});


// Admin dashboard
router.get("/admin", protect, adminOnly, (req, res) => {
  res.json({
    message: "Welcome Admin"
  });
});

router.get("/me", protect, async (req, res) => {
  const User = require("../models/User");

  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;