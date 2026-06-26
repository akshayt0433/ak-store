import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getWhatsAppOrderUrl } from "../services/products";

function ProductCard({ product, index = 0 }) {
  function handleWhatsAppClick(event) {
    event.preventDefault();
    event.stopPropagation();
    window.open(getWhatsAppOrderUrl(product.NAME));
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.1,
        duration: 0.6,
      }}
    >
      <Link to={`/products/${product.ID}`} className="card card-link">
        <img src={product.image_url} alt={product.NAME} />

        <div className="card-content">
          <h2>{product.NAME}</h2>

          <p className="subtitle">
            {product.CATEGORY || "Premium Collection"}
          </p>

          <div className="price">₹{product.PRICE}</div>
       

          <button
            type="button"
            className="order-btn"
            onClick={handleWhatsAppClick}
          >
            Order on WhatsApp
          </button>
        </div>
      </Link>
    </motion.div>
  );
}

export default ProductCard;
