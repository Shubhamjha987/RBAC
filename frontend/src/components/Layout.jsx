import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

/**
 * Layout
 * Shell component for all authenticated pages.
 * Renders the persistent Sidebar + the current page via <Outlet />.
 */
const Layout = () => (
  <div className="layout">
    <Sidebar />
    <main className="main-content">
      <Outlet />
    </main>
  </div>
);

export default Layout;
