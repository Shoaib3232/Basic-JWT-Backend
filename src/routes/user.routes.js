// routes/user.routes.js
const express = require("express");
const userController = require("../controllers/user.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

// Protect all routes
router.use(authMiddleware);

// These should be line by line - check line 13!
router.post("/", userController.createUser);      // Is this line 13?
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);


module.exports = router;