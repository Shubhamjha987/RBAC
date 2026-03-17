const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

/**
 * User CRUD Routes (RBAC enforced)
 *
 * GET    /api/users      — Admin only  : fetch all users
 * POST   /api/users      — Admin only  : create a new user
 * GET    /api/users/:id  — Admin | Self: get a single user
 * PUT    /api/users/:id  — Admin | Self: update a user
 * DELETE /api/users/:id  — Admin only  : delete a user
 */
router.get("/", protect, authorize("Admin"), getAllUsers);
router.post("/", protect, authorize("Admin"), createUser);
router.get("/:id", protect, getUserById); // RBAC enforced inside controller
router.put("/:id", protect, updateUser); // RBAC enforced inside controller
router.delete("/:id", protect, authorize("Admin"), deleteUser);

module.exports = router;
