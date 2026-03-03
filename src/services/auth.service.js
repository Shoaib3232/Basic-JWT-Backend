// services/auth.service.js
const User = require("../models/user.model");
const Counter = require("../models/counter.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const config = require("../config/config");

const authService = {
  async register(userData) {
    try {
      const { name, email, password } = userData;

      // Check if user exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error("User already exists with this email");
      }

      // Generate userId
      const counter = await Counter.findOneAndUpdate(
        { name: "userId" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
      );

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      // Create user
      const user = await User.create({
        userId: counter.seq,
        name,
        email,
        password: hashedPassword,
      });

      // Generate token
      const token = jwt.sign(
        { id: user._id },
        config.JWT_SECRET,
        { expiresIn: config.JWT_EXPIRE }
      );

      return {
        user: {
          id: user._id,
          userId: user.userId,
          name: user.name,
          email: user.email,
        },
        token,
      };
    } catch (error) {
      throw error;
    }
  },

  async login(email, password) {
    try {
      console.log("🔍 Login attempt for email:", email);
      
      // Find user with password
      const user = await User.findOne({ email }).select("+password");
      
      if (!user) {
        console.log("❌ No user found");
        throw new Error("Invalid credentials");
      }

      console.log("✅ User found, comparing passwords...");

      // Compare password
      const isMatch = await user.comparePassword(password);
      
      if (!isMatch) {
        console.log("❌ Password mismatch");
        throw new Error("Invalid credentials");
      }

      console.log("✅ Login successful");

      // Generate token
      const token = jwt.sign(
        { id: user._id },
        config.JWT_SECRET,
        { expiresIn: config.JWT_EXPIRE }
      );

      return {
        user: {
          id: user._id,
          userId: user.userId,
          name: user.name,
          email: user.email,
        },
        token,
      };
    } catch (error) {
      console.error("❌ Login error:", error.message);
      throw error;
    }
  },
};

module.exports = authService;