import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getWhatsAppOrderUrl } from "../services/products";

function FeaturedProduct({ product }) {
  if (!product) {
    return null;
  }

  return (
    <section className="featured-section">
      <motion.div
        className="featured-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="featured-image-wrap">
          <img src={product.image_url} alt={product.NAME} />
          <span className="featured-badge">Featured</span>
        </div>

        <div className="featured-content">
          <p className="featured-label">Signature Product</p>
          <h2>{product.NAME}</h2>

          {product.CATEGORY && (
            <p className="featured-category">{product.CATEGORY}</p>
          )}

          <p className="featured-price">₹{product.PRICE}</p>

          <div className="featured-actions">
            <Link to={`/products/${product.ID}`} className="featured-view-btn">
              View Details
            </Link>

            <button
              type="button"
              className="featured-order-btn"
              onClick={() =>
                window.open(getWhatsAppOrderUrl(product.NAME))
              }
            >
              Order on WhatsApp
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default FeaturedProduct;
