const express = require("express");
const authController = require("../controllers/auth.controller");

const router = express.Router();

// Public routes (no token needed)
router.post("/register", authController.register); // 👈 Day 1 & 2
router.post("/login", authController.login);       // 👈 Day 1 & 2

module.exports = router;