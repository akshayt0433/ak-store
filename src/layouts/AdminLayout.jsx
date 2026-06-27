import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../services/auth";
import "../pages/admin.css";
import "./admin-layout.css";

function AdminLayout() {
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }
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

<button
  className="logout-btn"
  onClick={handleLogout}
>
  Logout
</button>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
