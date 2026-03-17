const express = require("express");
const router = express.Router();
const { register, login, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

/**
 * Auth Routes
 *
 * POST /api/auth/register  — Register a new user
 * POST /api/auth/login     — Login and receive a JWT
 * GET  /api/auth/me        — Get the currently authenticated user
 */
router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);

module.exports = router;
