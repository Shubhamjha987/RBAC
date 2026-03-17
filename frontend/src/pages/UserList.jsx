import { useState, useEffect } from "react";
import { userService } from "../services/userService";
import UserForm from "./UserForm";
import Spinner from "../components/Spinner";
import toast from "react-hot-toast";

/**
 * UserList Page  (Admin only)
 * Displays a searchable table of all users with inline Edit / Delete actions.
 * Opens <UserForm> in a modal for create and edit operations.
 */
const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null); // user to confirm deletion
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  // ── CRUD callbacks ────────────────────────────────────────
  const openCreate = () => {
    setEditingUser(null);
    setShowModal(true);
  };
  const openEdit = (u) => {
    setEditingUser(u);
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
  };

  const handleSaved = (saved, isEdit) => {
    setUsers((prev) =>
      isEdit
        ? prev.map((u) => (u._id === saved._id ? { ...u, ...saved } : u))
        : [saved, ...prev],
    );
    closeModal();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await userService.deleteUser(deleteTarget._id);
      setUsers((prev) => prev.filter((u) => u._id !== deleteTarget._id));
      toast.success(`${deleteTarget.name} deleted`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    } finally {
      setDeleteTarget(null);
    }
  };

  // ── Filtering ─────────────────────────────────────────────
  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      {/* ── Page Header ─────────────────────────────── */}
      <div className="page-header">
        <div>
          <h2>User Management</h2>
          <p>Create, view, edit and delete system users</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>
          ➕ Add User
        </button>
      </div>

      <div className="page-content">
        <div className="card">
          {/* Card Header w/ search */}
          <div className="card-header">
            <h3>All Users ({filtered.length})</h3>
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search by name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: 240 }}
            />
          </div>

          {loading ? (
            <Spinner />
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">👥</div>
              <h3>No users found</h3>
              <p>Try a different search term or add a new user.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u, i) => (
                    <tr key={u._id}>
                      <td style={{ color: "var(--text-light)", fontSize: 13 }}>
                        {i + 1}
                      </td>

                      <td>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                          }}
                        >
                          <div
                            className="user-avatar"
                            style={{ width: 34, height: 34, fontSize: 14 }}
                          >
                            {u.name.charAt(0).toUpperCase()}
                          </div>
                          <span style={{ fontWeight: 500 }}>{u.name}</span>
                        </div>
                      </td>

                      <td style={{ color: "var(--gray)" }}>{u.email}</td>

                      <td>
                        <span className={`badge badge-${u.role.toLowerCase()}`}>
                          {u.role === "Admin" ? "🛡️" : "👤"} {u.role}
                        </span>
                      </td>

                      <td style={{ color: "var(--gray)", fontSize: 13 }}>
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>

                      <td>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => openEdit(u)}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => setDeleteTarget(u)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* ── Create / Edit Modal ──────────────────────── */}
      {showModal && (
        <UserForm
          user={editingUser}
          onClose={closeModal}
          onSaved={handleSaved}
        />
      )}

      {/* ── Delete Confirmation Modal ──────────────── */}
      {deleteTarget && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>🗑️ Confirm Delete</h3>
              <button
                className="modal-close"
                onClick={() => setDeleteTarget(null)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <p>
                Are you sure you want to delete{" "}
                <strong>{deleteTarget.name}</strong>?
              </p>
              <p className="text-sm text-gray mt-2">
                This action cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;
