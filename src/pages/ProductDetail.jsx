import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import {
  getProductById,
  getProductDescription,
  getProductSizes,
  getWhatsAppOrderUrl,
  isProductOrderable,
} from "../services/products";
import "../App.css";
import "./product-detail.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadProduct() {
      setLoading(true);
      setError(null);

      try {
        const data = await getProductById(id);

        if (!cancelled) {
          setProduct(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Product not found");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="product-detail-page">
        <div className="product-detail-state">
          <div className="product-detail-spinner" />
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-page">
        <div className="product-detail-state">
          <h1>Product not found</h1>
          <p>{error || "This product may have been removed."}</p>
          <Link to="/" className="product-detail-back-btn">
            Back to collection
          </Link>
        </div>
      </div>
    );
  }

  const description = getProductDescription(product);
  const sizes = getProductSizes(product);
  const canOrder = isProductOrderable(product);

  return (
    <div className="product-detail-page">
      <Navbar />

      <header className="product-detail-header">
        <Link to="/" className="product-detail-back">
          ← Back to collection
        </Link>
      </header>

      <motion.main
        className="product-detail-layout"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <section className="product-detail-image-wrap">
          {product.image_url ? (
            <img
              className="product-detail-image"
              src={product.image_url}
              alt={product.NAME}
            />
          ) : (
            <div className="product-detail-image-placeholder">
              No image available
            </div>
          )}

          {product.is_featured && (
            <span className="product-detail-featured">Featured</span>
          )}
        </section>

        <section className="product-detail-info">
          <p className="product-detail-brand">AK Shoes</p>

          {product.CATEGORY && (
            <span className="product-detail-category">{product.CATEGORY}</span>
          )}

          <h1 className="product-detail-name">{product.NAME}</h1>

          <div className="product-detail-meta">
            <span className="product-detail-price">₹{product.PRICE}</span>

          </div>


          <p className="product-detail-description">{description}</p>

          {sizes.length > 0 && (
            <div className="product-detail-sizes">
              <p className="product-detail-sizes-label">Available Sizes</p>
              <div className="product-detail-sizes-list">
                {sizes.map((size) => (
                  <span key={size} className="product-detail-size">
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            className="product-detail-whatsapp"
            disabled={!canOrder}
            onClick={() => window.open(getWhatsAppOrderUrl(product.NAME))}
          >
            {!canOrder ? "Currently Unavailable" : "Order on WhatsApp"}
          </button>
        </section>
      </motion.main>
    </div>
  );
}

export default ProductDetail;
