import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * ProtectedRoute
 * Guards routes that require authentication and/or specific roles.
 *
 * Usage:
 *   <Route element={<ProtectedRoute />}>               ← any auth'd user
 *   <Route element={<ProtectedRoute roles={['Admin']} />}>  ← Admin only
 *
 * @param {string[]} [roles] - Optional whitelist of allowed roles
 */
const ProtectedRoute = ({ roles }) => {
  const { user, loading } = useAuth();

  // Wait for the auth state to rehydrate from localStorage
  if (loading) {
    return (
      <div className="spinner-overlay">
        <div className="spinner" />
      </div>
    );
  }

  // Not logged in → redirect to login
  if (!user) return <Navigate to="/login" replace />;

  // Logged in but wrong role → redirect to dashboard
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
