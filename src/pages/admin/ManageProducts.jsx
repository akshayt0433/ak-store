import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import supabase from "../../lib/supabase";
import ConfirmDialog from "../../components/ConfirmDialog";
import {
  deleteProduct,
  getAllProducts,
  toggleFeatured,
} from "../../services/products";
import { deleteProductImage } from "../../services/storage";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadProducts() {
    setLoading(true);

    try {
      const data = await getAllProducts();
      setProducts(data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function handleDelete() {
    if (!deleteTarget) {
      return;
    }

    try {
      await deleteProductImage(deleteTarget.image_url);
      await deleteProduct(deleteTarget.ID);
      setDeleteTarget(null);
      loadProducts();
    } catch (error) {
      alert(error.message || "Failed to delete product");
    }
  }

  async function handleToggleFeatured(product) {
    try {
      await toggleFeatured(product.ID, !product.is_featured);
      loadProducts();
    } catch (error) {
      alert(error.message || "Failed to update featured status");
    }
  }
  async function handleToggleActive(product) {
  try {
    const { error } = await supabase
      .from("products")
      .update({
        is_active: !product.is_active,
      })
      .eq("ID", product.ID);

    if (error) throw error;

    loadProducts();
  } catch (error) {
    alert(error.message || "Failed to update status");
  }
}

  const filteredProducts = products.filter((product) =>
    product.NAME.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <header className="admin-page-header">
        <h1>Manage Products</h1>
        <p>Edit, feature, or remove products from your store.</p>
      </header>

      <div className="admin-quick-actions">
        <Link to="/admin/products/new" className="admin-action-btn">
          Add Product
        </Link>
      </div>

      <input
        className="admin-input"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        style={{ maxWidth: 360, marginBottom: 20 }}
      />

      <div className="admin-table-wrap">
        {loading ? (
          <p style={{ padding: 24 }}>Loading products...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.ID}>
                  <td>
                    <img
                      src={product.image_url}
                      alt={product.NAME}
                      className="admin-table-thumb"
                    />
                  </td>
                  <td>
                    {product.NAME}
                    {product.is_featured && (
                      <span className="admin-badge featured" style={{ marginLeft: 8 }}>
                        Featured
                      </span>
                    )}
                  </td>
                  <td>{product.CATEGORY || "—"}</td>
                  <td>₹{product.PRICE}</td>
                  <td>{product.stock ?? "—"}</td>
                  <td>
                    {product.is_active ? (
                      <span className="admin-badge active">Active</span>
                    ) : (
                      <span className="admin-badge inactive">Inactive</span>
                    )}
                  </td>
                  <td>
                    <div className="admin-table-actions">
                      <Link
                        to={`/admin/products/${product.ID}/edit`}
                        className="admin-table-btn edit"
                      >
                        Edit
                      </Link>
                      <button
  type="button"
  className="admin-table-btn featured"
  onClick={() => handleToggleFeatured(product)}
>
  {product.is_featured ? "Unfeature" : "Feature"}
</button>

<button
  type="button"
  className="admin-table-btn"
  onClick={() => handleToggleActive(product)}
>
  {product.is_active ? "Deactivate" : "Activate"}
</button>

<button
  type="button"
  className="admin-table-btn delete"
  onClick={() => setDeleteTarget(product)}
>
  Delete
</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete product?"
        message={`Are you sure you want to delete "${deleteTarget?.NAME}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default ManageProducts;
