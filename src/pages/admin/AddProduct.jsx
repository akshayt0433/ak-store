import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../../components/ProductForm";
import {
  createProduct,
  formatSizesForSave,
  setFeaturedProduct,
} from "../../services/products";
import { uploadProductImage } from "../../services/storage";

function AddProduct() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function handleSubmit({ form, image }) {
    if (!image) {
      alert("Please select a product image");
      return;
    }

    setLoading(true);

    try {
      const imageUrl = await uploadProductImage(image);

      const productData = {
        NAME: form.NAME,
        PRICE: Number(form.PRICE),
        DESCRIPTION: form.DESCRIPTION,
        CATEGORY: form.CATEGORY,
        SIZES: formatSizesForSave(form.SIZES),
        stock: form.stock === "" ? null : Number(form.stock),
        image_url: imageUrl,
        is_featured: form.is_featured,
        is_active: form.is_active,
      };

      const created = await createProduct(productData);

      if (form.is_featured) {
        await setFeaturedProduct(created.ID);
      }

      navigate("/admin/products");
    } catch (error) {
      alert(error.message || "Failed to save product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <header className="admin-page-header">
        <h1>Add Product</h1>
        <p>Upload a new product to your store.</p>
      </header>

      <div className="admin-form-card">
        <ProductForm
          submitLabel="Upload Product"
          loading={loading}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}

export default AddProduct;
