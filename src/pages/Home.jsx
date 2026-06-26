import { useEffect, useState } from "react";

import { useSearchParams } from "react-router-dom";

import {

  getCategories,

  getFeaturedProducts,

  getProducts,

} from "../services/products";

import CategoriesSidebar from "../components/CategoriesSidebar";

import FeaturedProduct from "../components/FeaturedProduct";

import Navbar from "../components/Navbar";

import ProductCard from "../components/ProductCard";

import "../App.css";

import { motion } from "framer-motion";



function Home() {

  const [searchParams] = useSearchParams();

  const category = searchParams.get("category") || "all";



  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [categories, setCategories] = useState([]);

  const [featuredProduct, setFeaturedProduct] = useState(null);

  const [menuOpen, setMenuOpen] = useState(false);




  useEffect(() => {

    getCategories()

      .then(setCategories)

      .catch(() => setCategories([]));

  }, []);



  useEffect(() => {

    getProducts({ category })

      .then(setProducts)

      .catch(() => setProducts([]));

  }, [category]);



  useEffect(() => {

    getFeaturedProducts()

      .then((featured) => setFeaturedProduct(featured[0] || null))

      .catch(() => setFeaturedProduct(null));

  }, []);



return (
  <div>

      <Navbar onMenuClick={() => setMenuOpen(!menuOpen)} />
        <p style={{ color: "white" }}>
  {menuOpen ? "OPEN" : "CLOSED"}
</p>


        {menuOpen && (
  <div className="mobile-drawer">

    <button
      className="close-btn"
      onClick={() => setMenuOpen(false)}
    >
      ✕
    </button>

    <CategoriesSidebar
      categories={categories}
    />

  </div>
)}



      <section className="hero">

        <motion.h1

          initial={{ opacity: 0, y: -100 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ duration: 1 }}

        >

          AK STORE

        </motion.h1>



        <motion.p

          initial={{ opacity: 0 }}

          animate={{ opacity: 1 }}

          transition={{ delay: 0.5 }}

        >

        Premium Products For Everyone

        </motion.p>



       <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  onClick={() =>
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }
>
  Explore Collection
</motion.button>

</section>

<FeaturedProduct product={featuredProduct} />

<div className="search-bar">
  <input
    type="text"
    placeholder="🔍 Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>

<div className="store-layout">

  <div className="desktop-sidebar">
    <CategoriesSidebar
      categories={categories}
    />
  </div>

  <section className="products">
    {products.length === 0 ? (
      <p className="products-empty">
        No products found in this category.
      </p>
    ) : (
      products
        .filter((product) =>
          product.NAME?.toLowerCase().includes(
            search.toLowerCase()
          )
        )
        .map((product, index) => (
          <ProductCard
            key={product.ID}
            product={product}
            index={index}
          />
        ))
    )}
  </section>
</div>
</div>
);
}

export default Home;