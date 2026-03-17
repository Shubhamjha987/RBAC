import { useState, useEffect } from "react";
import { userService } from "../services/userService";
import toast from "react-hot-toast";

/**
 * UserForm  (Modal Component)
 * Used by UserList for both creating a new user and editing an existing one.
 *
 * Props:
 *   user    — existing user object for edit mode, or null for create mode
 *   onClose — called when the modal should close without saving
 *   onSaved — called with (savedUser, isEdit) after a successful save
 */
const UserForm = ({ user, onClose, onSaved }) => {
  const isEdit = !!user;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "User",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Populate form when editing
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        password: "",
        role: user.role,
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = { ...formData };
      // Don't send empty password on edit (keep existing)
      if (isEdit && !payload.password) delete payload.password;

      const saved = isEdit
        ? await userService.updateUser(user._id, payload)
        : await userService.createUser(payload);

      toast.success(isEdit ? "User updated ✅" : "User created ✅");
      onSaved(saved, isEdit);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>{isEdit ? "✏️ Edit User" : "➕ Add New User"}</h3>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="alert alert-error">⚠️ {error}</div>}

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
                minLength={2}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                {isEdit
                  ? "New Password (leave blank to keep current)"
                  : "Password"}
              </label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder={isEdit ? "••••••••" : "Min. 6 characters"}
                value={formData.password}
                onChange={handleChange}
                required={!isEdit}
                minLength={isEdit ? undefined : 6}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Role</label>
              <select
                name="role"
                className="form-control"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="User">👤 User</option>
                <option value="Admin">🛡️ Admin</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Saving…" : isEdit ? "Update User" : "Create User"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;
