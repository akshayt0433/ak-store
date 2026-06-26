import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAllProducts,
  getCategories,
  getFeaturedCount,
  getProductCount,
} from "../../services/products";

function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    featured: 0,
    categories: 0,
  });
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [productCount, featuredCount, categories, products] =
          await Promise.all([
            getProductCount(),
            getFeaturedCount(),
            getCategories(),
            getAllProducts(),
          ]);

        setStats({
          products: productCount,
          featured: featuredCount,
          categories: categories.length,
        });
        setRecentProducts(products.slice(0, 5));
      } catch {
        setStats({ products: 0, featured: 0, categories: 0 });
        setRecentProducts([]);
      }
    }

    loadDashboard();
  }, []);

  return (
    <div>
      <header className="admin-page-header">
        <h1>Dashboard</h1>
        <p>Overview of your shoe store inventory.</p>
      </header>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <span>Total Products</span>
          <strong>{stats.products}</strong>
        </div>
        <div className="admin-stat-card">
          <span>Featured</span>
          <strong>{stats.featured}</strong>
        </div>
        <div className="admin-stat-card">
          <span>Categories</span>
          <strong>{stats.categories}</strong>
        </div>
      </div>

      <div className="admin-quick-actions">
        <Link to="/admin/products/new" className="admin-action-btn">
          Add Product
        </Link>
        <Link to="/admin/products" className="admin-action-btn secondary">
          Manage Products
        </Link>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentProducts.map((product) => (
              <tr key={product.ID}>
                <td>
                  <img
                    src={product.image_url}
                    alt={product.NAME}
                    className="admin-table-thumb"
                  />
                </td>
                <td>{product.NAME}</td>
                <td>{product.CATEGORY || "—"}</td>
                <td>₹{product.PRICE}</td>
                <td>
                  {product.is_active ? (
                    <span className="admin-badge active">Active</span>
                  ) : (
                    <span className="admin-badge inactive">Inactive</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
