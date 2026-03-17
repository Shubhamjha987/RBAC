const User = require("../models/User");

// ─────────────────────────────────────────────────────────────
// @desc    Get all users
// @route   GET /api/users
// @access  Private — Admin only
// ─────────────────────────────────────────────────────────────
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error("getAllUsers error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────
// @desc    Get a single user by ID
// @route   GET /api/users/:id
// @access  Private — Admin or the user themselves
// ─────────────────────────────────────────────────────────────
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // RBAC: only Admin or the owner can view this profile
    if (
      req.user.role !== "Admin" &&
      req.user._id.toString() !== req.params.id
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to view this user profile" });
    }

    res.json(user);
  } catch (error) {
    console.error("getUserById error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────
// @desc    Create a new user (Admin panel)
// @route   POST /api/users
// @access  Private — Admin only
// ─────────────────────────────────────────────────────────────
const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide name, email, and password" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res
        .status(400)
        .json({ message: "A user with that email already exists" });
    }

    const user = await User.create({ name, email, password, role });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    });
  } catch (error) {
    console.error("createUser error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────
// @desc    Update a user by ID
// @route   PUT /api/users/:id
// @access  Private — Admin (any field) | User (own name/email/password only)
// ─────────────────────────────────────────────────────────────
const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // RBAC: Admin can update anyone; a User can only update their own account
    if (
      req.user.role !== "Admin" &&
      req.user._id.toString() !== req.params.id
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this user" });
    }

    const { name, email, password, role } = req.body;

    // Only Admins are allowed to change role
    if (role && req.user.role !== "Admin") {
      return res
        .status(403)
        .json({ message: "Only admins can change user roles" });
    }

    // Apply updates
    if (name) user.name = name;
    if (email) user.email = email;
    if (role && req.user.role === "Admin") user.role = role;
    if (password) user.password = password; // re-hashed by pre-save hook

    const updated = await user.save();

    res.json({
      _id: updated._id,
      name: updated.name,
      email: updated.email,
      role: updated.role,
      updatedAt: updated.updatedAt,
    });
  } catch (error) {
    console.error("updateUser error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// ─────────────────────────────────────────────────────────────
// @desc    Delete a user by ID
// @route   DELETE /api/users/:id
// @access  Private — Admin only
// ─────────────────────────────────────────────────────────────
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Prevent admin from deleting their own account
    if (req.user._id.toString() === req.params.id) {
      return res
        .status(400)
        .json({ message: "You cannot delete your own account" });
    }

    await user.deleteOne();

    res.json({ message: `User '${user.name}' deleted successfully` });
  } catch (error) {
    console.error("deleteUser error:", error.message);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
