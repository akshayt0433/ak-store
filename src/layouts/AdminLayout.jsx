import { NavLink, Outlet } from "react-router-dom";
import "../pages/admin.css";
import "./admin-layout.css";

function AdminLayout() {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h1 className="admin-sidebar-brand">AK Admin</h1>

        <nav className="admin-sidebar-nav">
          <NavLink to="/admin" end className="admin-sidebar-link">
            Dashboard
          </NavLink>
          <NavLink to="/admin/products" className="admin-sidebar-link">
            Manage Products
          </NavLink>
          <NavLink to="/admin/products/new" className="admin-sidebar-link">
            Add Product
          </NavLink>
        </nav>

        <NavLink to="/" className="admin-sidebar-back">
          ← Back to store
        </NavLink>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
