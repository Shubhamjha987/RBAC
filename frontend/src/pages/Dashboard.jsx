import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { userService } from "../services/userService";
import Spinner from "../components/Spinner";

/**
 * Dashboard Page
 * - Admin: shows system stats + a table of recent users
 * - User : shows their own account summary with a link to their profile
 */
const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, admins: 0, users: 0 });
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role === "Admin") {
      fetchAdminData();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchAdminData = async () => {
    try {
      const all = await userService.getAllUsers();
      setStats({
        total: all.length,
        admins: all.filter((u) => u.role === "Admin").length,
        users: all.filter((u) => u.role === "User").length,
      });
      // Show 5 most-recently created
      setRecentUsers(all.slice(0, 5));
    } catch {
      // silently ignore — toast handled in UserList if admin navigates there
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      {/* ── Page Header ─────────────────────────────── */}
      <div className="page-header">
        <div>
          <h2>Welcome back, {user?.name}! 👋</h2>
          <p>
            {user?.role === "Admin"
              ? "Here's an overview of your system"
              : "View your profile and manage your account"}
          </p>
        </div>
        {user?.role === "Admin" && (
          <Link to="/users" className="btn btn-primary">
            ➕ Add User
          </Link>
        )}
      </div>

      <div className="page-content">
        {/* ── Admin Dashboard ──────────────────────── */}
        {user?.role === "Admin" ? (
          <>
            {/* Stats */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon blue">👥</div>
                <div className="stat-info">
                  <h3>{stats.total}</h3>
                  <p>Total Users</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon purple">🛡️</div>
                <div className="stat-info">
                  <h3>{stats.admins}</h3>
                  <p>Admins</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green">👤</div>
                <div className="stat-info">
                  <h3>{stats.users}</h3>
                  <p>Regular Users</p>
                </div>
              </div>
            </div>

            {/* Recent Users Table */}
            <div className="card">
              <div className="card-header">
                <h3>Recent Users</h3>
                <Link to="/users" className="btn btn-secondary btn-sm">
                  View All →
                </Link>
              </div>
              {recentUsers.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">👥</div>
                  <h3>No users yet</h3>
                  <p>Start by creating the first user.</p>
                </div>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentUsers.map((u) => (
                        <tr key={u._id}>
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
                                style={{ width: 32, height: 32, fontSize: 13 }}
                              >
                                {u.name.charAt(0).toUpperCase()}
                              </div>
                              {u.name}
                            </div>
                          </td>
                          <td style={{ color: "var(--gray)" }}>{u.email}</td>
                          <td>
                            <span
                              className={`badge badge-${u.role.toLowerCase()}`}
                            >
                              {u.role}
                            </span>
                          </td>
                          <td style={{ color: "var(--gray)", fontSize: 13 }}>
                            {new Date(u.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        ) : (
          /* ── Regular User Dashboard ──────────────── */
          <div className="card profile-card">
            <div className="card-header">
              <h3>Your Account</h3>
              <Link to="/profile" className="btn btn-primary btn-sm">
                ✏️ Edit Profile
              </Link>
            </div>
            <div className="card-body">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  marginBottom: 28,
                }}
              >
                <div
                  className="user-avatar"
                  style={{ width: 64, height: 64, fontSize: 26 }}
                >
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 700 }}>
                    {user?.name}
                  </h3>
                  <p style={{ color: "var(--gray)", fontSize: 14 }}>
                    {user?.email}
                  </p>
                </div>
              </div>
              <div className="profile-info">
                <div className="info-item">
                  <label>Role</label>
                  <span className={`badge badge-${user?.role?.toLowerCase()}`}>
                    {user?.role}
                  </span>
                </div>
                <div className="info-item">
                  <label>Account Status</label>
                  <span className="badge badge-user">✅ Active</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
