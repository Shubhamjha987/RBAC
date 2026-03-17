import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { userService } from "../services/userService";
import toast from "react-hot-toast";

/**
 * Profile Page
 * Lets any authenticated user view and update their own profile.
 * Regular users cannot change their role (enforced on the backend too).
 */
const Profile = () => {
  const { user, updateUser } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = { name: formData.name, email: formData.email };
      if (formData.password) payload.password = formData.password;

      await userService.updateUser(user._id, payload);

      // Sync context + localStorage
      updateUser({ name: formData.name, email: formData.email });

      toast.success("Profile updated ✅");
      setEditMode(false);
      setFormData((prev) => ({ ...prev, password: "" }));
    } catch (err) {
      setError(
        err.response?.data?.message || "Update failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditMode(false);
    setError("");
    setFormData({ name: user?.name, email: user?.email, password: "" });
  };

  return (
    <div>
      {/* ── Page Header ─────────────────────────────── */}
      <div className="page-header">
        <div>
          <h2>My Profile</h2>
          <p>View and update your personal information</p>
        </div>
        {!editMode && (
          <button className="btn btn-primary" onClick={() => setEditMode(true)}>
            ✏️ Edit Profile
          </button>
        )}
      </div>

      <div className="page-content">
        <div className="card profile-card">
          <div className="card-body">
            {/* Avatar + name */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginBottom: 32,
              }}
            >
              <div
                className="user-avatar"
                style={{ width: 78, height: 78, fontSize: 30 }}
              >
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>
                  {user?.name}
                </h2>
                <p style={{ color: "var(--gray)", fontSize: 14 }}>
                  {user?.email}
                </p>
                <span
                  className={`badge badge-${user?.role?.toLowerCase()}`}
                  style={{ marginTop: 8, display: "inline-flex" }}
                >
                  {user?.role}
                </span>
              </div>
            </div>

            {editMode ? (
              /* ── Edit Form ────────────────────────── */
              <form onSubmit={handleSubmit}>
                {error && <div className="alert alert-error">⚠️ {error}</div>}

                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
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
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">New Password (optional)</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Leave blank to keep current password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                  />
                </div>

                <div style={{ display: "flex", gap: 12 }}>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Saving…" : "💾 Save Changes"}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              /* ── Read-only View ───────────────────── */
              <div className="profile-info">
                <div className="info-item">
                  <label>Full Name</label>
                  <span>{user?.name}</span>
                </div>
                <div className="info-item">
                  <label>Email Address</label>
                  <span>{user?.email}</span>
                </div>
                <div className="info-item">
                  <label>Role</label>
                  <span className={`badge badge-${user?.role?.toLowerCase()}`}>
                    {user?.role}
                  </span>
                </div>
                <div className="info-item">
                  <label>User ID</label>
                  <span
                    style={{
                      fontSize: 12,
                      color: "var(--gray)",
                      wordBreak: "break-all",
                    }}
                  >
                    {user?._id}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
