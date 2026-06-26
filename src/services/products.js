import supabase from "../lib/supabase";

const PRODUCT_COLUMNS =
  "ID, NAME, PRICE, DESCRIPTION, CATEGORY, SIZES, image_url, stock, is_featured, is_active";

export async function getProducts({ category } = {}) {
  let query = supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("is_active", true)
    .order("ID", { ascending: false });

  if (category && category !== "all") {
    query = query.eq("CATEGORY", category);
  }

  const { data, error } = await query;

  if (error) throw error;

  return data;
}

export async function getAllProducts() {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .order("ID", { ascending: false });

  if (error) throw error;

  return data;
}

export async function getProductById(id) {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("ID", id)
    .single();

  if (error) throw error;

  return data;
}

export async function getFeaturedProducts() {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("is_featured", true)
    .eq("is_active", true)
    .order("ID", { ascending: false });

  if (error) throw error;

  return data;
}

export async function getCategories() {
  const { data, error } = await supabase
    .from("products")
    .select("CATEGORY")
    .eq("is_active", true)
    .not("CATEGORY", "is", null);

  if (error) throw error;

  const categories = [
    ...new Set(data.map((row) => row.CATEGORY).filter(Boolean)),
  ];

  return categories.sort();
}

export async function getProductCount() {
  const { count, error } = await supabase
    .from("products")
    .select("ID", { count: "exact", head: true });

  if (error) throw error;

  return count ?? 0;
}

export async function getFeaturedCount() {
  const { count, error } = await supabase
    .from("products")
    .select("ID", { count: "exact", head: true })
    .eq("is_featured", true);

  if (error) throw error;

  return count ?? 0;
}

export async function createProduct(product) {
  const { data, error } = await supabase
    .from("products")
    .insert([product])
    .select(PRODUCT_COLUMNS)
    .single();

  if (error) throw error;

  return data;
}

export async function updateProduct(id, updates) {
  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("ID", id)
    .select(PRODUCT_COLUMNS)
    .single();

  if (error) throw error;

  return data;
}

export async function deleteProduct(id) {
  const { error } = await supabase
    .from("products")
    .delete()
    .eq("ID", id);

  if (error) throw error;
}

export async function setFeaturedProduct(id) {
  await supabase
    .from("products")
    .update({ is_featured: false })
    .eq("is_featured", true);

  return updateProduct(id, { is_featured: true });
}

export async function toggleFeatured(id, isFeatured) {
  if (isFeatured) {
    return setFeaturedProduct(id);
  }

  return updateProduct(id, { is_featured: false });
}

export function getProductDescription(product) {
  if (product.DESCRIPTION) {
    return product.DESCRIPTION;
  }

  return "Crafted for comfort and style. Premium materials, refined finish, and everyday durability.";
}

export function getProductStock(product) {
  const stock = product.stock;

  if (stock === null || stock === undefined) {
    return { label: "In Stock", status: "in-stock" };
  }

  if (stock <= 0) {
    return { label: "Out of Stock", status: "out-of-stock" };
  }

  if (stock <= 5) {
    return { label: `Only ${stock} left`, status: "low-stock" };
  }

  return { label: "In Stock", status: "in-stock" };
}

export function getProductSizes(product) {
  const sizes = product.SIZES;

  if (!sizes) return [];

  if (Array.isArray(sizes)) {
    return sizes.map(String);
  }

  if (typeof sizes === "string") {
    return sizes
      .split(",")
      .map((size) => size.trim())
      .filter(Boolean);
  }

  return [];
}

export function formatSizesForSave(sizesText) {
  return sizesText
    .split(",")
    .map((size) => size.trim())
    .filter(Boolean)
    .join(", ");
}

export function isProductOrderable(product) {
  if (product.is_active === false) {
    return false;
  }

  const stock = product.stock;

  if (stock === null || stock === undefined) {
    return true;
  }

  return stock > 0;
}

export function getWhatsAppOrderUrl(productName) {
  const message = encodeURIComponent(
    `Hello, I want to order ${productName}`
  );

  return `https://wa.me/919947299570?text=${message}`;
}