import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ProductForm from "../../components/ProductForm";
import {
  formatSizesForSave,
  getProductById,
  setFeaturedProduct,
  updateProduct,
} from "../../services/products";
import {
  deleteProductImage,
  uploadProductImage,
} from "../../services/storage";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProductById(id)
      .then(setProduct)
      .catch((err) => setError(err.message || "Product not found"))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit({ form, image }) {
    setSaving(true);

    try {
      const updates = {
        NAME: form.NAME,
        PRICE: Number(form.PRICE),
        DESCRIPTION: form.DESCRIPTION,
        CATEGORY: form.CATEGORY,
        SIZES: formatSizesForSave(form.SIZES),
        stock: form.stock === "" ? null : Number(form.stock),
        is_featured: form.is_featured,
        is_active: form.is_active,
      };

      if (image) {
        await deleteProductImage(product.image_url);
        updates.image_url = await uploadProductImage(image);
      }

      await updateProduct(id, updates);

      if (form.is_featured) {
        await setFeaturedProduct(id);
      }

      navigate("/admin/products");
    } catch (err) {
      alert(err.message || "Failed to update product");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (error || !product) {
    return (
      <div>
        <p>{error || "Product not found"}</p>
        <Link to="/admin/products" className="admin-action-btn secondary">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <header className="admin-page-header">
        <h1>Edit Product</h1>
        <p>Update details for {product.NAME}.</p>
      </header>

      <div className="admin-form-card">
        <ProductForm
          initialValues={{
            NAME: product.NAME,
            PRICE: String(product.PRICE),
            DESCRIPTION: product.DESCRIPTION || "",
            CATEGORY: product.CATEGORY || "",
            SIZES: product.SIZES || "",
            stock: product.stock === null ? "" : String(product.stock),
            is_featured: product.is_featured ?? false,
            is_active: product.is_active ?? true,
            image_url: product.image_url,
          }}
          submitLabel="Save Changes"
          loading={saving}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}

export default EditProduct;
