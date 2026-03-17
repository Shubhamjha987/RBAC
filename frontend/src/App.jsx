import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import UserList from "./pages/UserList";
import Profile from "./pages/Profile";

/**
 * App
 * Root component — sets up routing with AuthProvider context.
 *
 * Route hierarchy:
 *   /login               → Login page        (public)
 *   /register            → Register page     (public)
 *   /dashboard           → Dashboard         (any auth'd user)
 *   /profile             → My Profile        (any auth'd user)
 *   /users               → User Management   (Admin only)
 *   /                    → redirect → /dashboard
 */
function App() {
  return (
    <Router>
      <AuthProvider>
        {/* Global toast notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: "#1e293b",
              color: "#f8fafc",
              borderRadius: "10px",
              fontSize: "14px",
              padding: "12px 16px",
            },
            success: {
              iconTheme: { primary: "#22c55e", secondary: "#f8fafc" },
            },
            error: { iconTheme: { primary: "#ef4444", secondary: "#f8fafc" } },
          }}
        />

        <Routes>
          {/* ── Public Routes ── */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ── Protected Routes (any authenticated user) ── */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />

              {/* ── Admin-only Routes ── */}
              <Route element={<ProtectedRoute roles={["Admin"]} />}>
                <Route path="/users" element={<UserList />} />
              </Route>
            </Route>
          </Route>

          {/* ── Fallback Redirects ── */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
